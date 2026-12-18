<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { requiredValidator } from '@zeros/ui'
import { ZEditor } from '@zeros/ui/editor'
import { type Product, type ProductStatus, categories, nextProductId, products } from '@/data/catalog'
import CategoryDrawer from './CategoryDrawer.vue'

const route = useRoute()
const router = useRouter()
const editing = computed(() => products.find(p => p.id === Number(route.query.id)) ?? null)

// ---- Formulario (copia del producto al editar) ----
const p = reactive<Product>(editing.value
  ? JSON.parse(JSON.stringify(editing.value))
  : { id: 0, name: '', brand: '', categoryId: 0, description: '', sku: '', barcode: '', price: 0, discountPrice: null, qty: 0, inStock: true, status: 'Publicado', tags: [], images: [] })
const files = ref<File[]>([])
const chargeTax = ref(true)
const vendor = ref<string | null>(p.brand || null)
const collection = ref<string | null>(null)
const form = ref()

// ---- Variantes ----
const variants = ref([{ type: 'Tamaño', value: '' }])
const variantTypes = ['Tamaño', 'Color', 'Peso', 'Material', 'Capacidad']

// ---- Inventario ----
const invTab = ref('restock')
const restockQty = ref<number | null>(null)
const inventory = reactive({ inStock: p.qty, transit: 390, lastRestock: '24 de junio de 2026', lifetime: 2430 })
const shipping = ref('seller')
const delivery = ref('worldwide')
const deliveryCountries = ref<string[]>([])
const attributes = reactive({ fragile: false, biodegradable: true, frozen: false, expiry: false, expiryDate: '' })
const advanced = reactive({ idType: 'ISBN', id: '' })
const invTabs = [
  { value: 'restock', title: 'Reponer', icon: 'plus' },
  { value: 'shipping', title: 'Envío', icon: 'truck' },
  { value: 'delivery', title: 'Entrega global', icon: 'globe' },
  { value: 'attributes', title: 'Atributos', icon: 'link' },
  { value: 'advanced', title: 'Avanzado', icon: 'lock' },
]
function restock() {
  const n = Number(restockQty.value)
  if (!n || n < 1) return
  inventory.inStock += n
  inventory.lifetime += n
  inventory.lastRestock = new Date().toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })
  restockQty.value = null
  notify(`Se agregaron ${n} unidades al stock`)
}

// ---- Organizar ----
const vendors = ['Nova', 'Andes', 'Casa+', 'Piel Sana', 'Editorial Sur', 'Play Zeta', 'Bebé Feliz', 'Café Andino', 'TecLab', 'Pulse', 'Lumen']
const catDrawer = ref(false)

// ---- Imagen desde URL ----
const urlDialog = ref(false)
const imageUrl = ref('')
function addUrl() {
  if (!/^https?:\/\/\S+$/.test(imageUrl.value)) return
  p.images.push(imageUrl.value)
  imageUrl.value = ''
  urlDialog.value = false
}

// ---- Guardar ----
const snackbar = ref({ show: false, text: '' })
const notify = (text: string) => (snackbar.value = { show: true, text })
const positive = (v: number) => Number(v) > 0 || 'Debe ser mayor a 0'
const belowPrice = (v: number | null) => v === null || v === ('' as unknown) || Number(v) < Number(p.price) || 'Debe ser menor al precio base'

async function save(status: ProductStatus) {
  const { valid } = await form.value.validate()
  if (!valid) return notify('Revisa los campos marcados')
  const data: Product = {
    ...JSON.parse(JSON.stringify(p)),
    brand: vendor.value ?? '',
    price: Number(p.price),
    discountPrice: p.discountPrice ? Number(p.discountPrice) : null,
    qty: inventory.inStock,
    status,
    // Las imágenes subidas se guardan como URL locales para la vista previa del demo
    images: [...p.images, ...files.value.map(f => URL.createObjectURL(f))],
  }
  if (editing.value) Object.assign(editing.value, data)
  else products.unshift({ ...data, id: nextProductId() })
  router.push('/apps/ecommerce/product/list')
}
</script>

<template>
  <VForm ref="form" @submit.prevent="save('Publicado')">
    <div class="d-flex flex-wrap align-center justify-space-between ga-4 mb-6">
      <div>
        <h4 class="text-h4 mb-1">{{ editing ? 'Editar producto' : 'Agregar un producto nuevo' }}</h4>
        <p class="text-body-1 mb-0">Pedidos realizados en toda tu tienda</p>
      </div>
      <div class="d-flex flex-wrap ga-3">
        <VBtn variant="outlined" color="secondary" to="/apps/ecommerce/product/list">Descartar</VBtn>
        <VBtn variant="outlined" @click="save('Inactivo')">Guardar borrador</VBtn>
        <VBtn type="submit">{{ editing ? 'Guardar y publicar' : 'Publicar producto' }}</VBtn>
      </div>
    </div>

    <VRow>
      <VCol cols="12" md="8">
        <!-- Información -->
        <ZCard title="Información del producto" class="mb-6">
          <VCardText>
            <VRow>
              <VCol cols="12"><ZTextField v-model="p.name" label="Nombre del producto" :rules="[requiredValidator]" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="p.sku" label="SKU" :rules="[requiredValidator]" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="p.barcode" label="Código de barras" /></VCol>
              <VCol cols="12">
                <p class="text-body-2 mb-2">Descripción (opcional)</p>
                <ZEditor v-model="p.description" placeholder="Describe el producto…" :min-height="140" />
              </VCol>
            </VRow>
          </VCardText>
        </ZCard>

        <!-- Imágenes -->
        <ZCard title="Imágenes del producto" class="mb-6">
          <template #append>
            <VBtn variant="text" size="small" @click="urlDialog = true">Agregar desde URL</VBtn>
          </template>
          <VCardText>
            <div v-if="p.images.length" class="d-flex flex-wrap ga-3 mb-4">
              <div v-for="(img, i) in p.images" :key="img" class="z-dropzone__file">
                <img :src="img" alt="" class="z-dropzone__thumb">
                <VBtn variant="text" size="x-small" color="error" @click="p.images.splice(i, 1)">Quitar</VBtn>
              </div>
            </div>
            <ZDropzone v-model="files" accept="image/*" :max-size="5" @rejected="r => notify(`${r[0]!.file.name}: ${r[0]!.reason}`)">
              <template #hint>PNG, JPG o WEBP · máximo 5 MB por imagen</template>
            </ZDropzone>
          </VCardText>
        </ZCard>

        <!-- Variantes -->
        <ZCard title="Variantes" class="mb-6">
          <VCardText>
            <VRow v-for="(v, i) in variants" :key="i" class="align-center">
              <VCol cols="12" sm="4"><ZSelect v-model="v.type" :items="variantTypes" label="Variante" /></VCol>
              <VCol cols="10" sm="7"><ZTextField v-model="v.value" label="Valor" placeholder="Ej.: M, L, XL" /></VCol>
              <VCol cols="2" sm="1" class="text-end">
                <VBtn icon variant="text" color="default" size="small" :disabled="variants.length === 1" aria-label="Quitar variante" @click="variants.splice(i, 1)"><VIcon icon="x" size="20" /></VBtn>
              </VCol>
            </VRow>
            <VBtn prepend-icon="plus" class="mt-4" @click="variants.push({ type: 'Color', value: '' })">Agregar otra opción</VBtn>
          </VCardText>
        </ZCard>

        <!-- Inventario -->
        <ZCard title="Inventario">
          <VCardText>
            <VRow>
              <VCol cols="12" md="4" class="z-col-divider">
                <VTabs v-model="invTab" direction="vertical" class="z-tabs-pills">
                  <VTab v-for="t in invTabs" :key="t.value" :value="t.value" :prepend-icon="t.icon" rounded="lg">{{ t.title }}</VTab>
                </VTabs>
              </VCol>
              <VCol cols="12" md="8">
                <VWindow v-model="invTab" :touch="false">
                  <VWindowItem value="restock">
                    <h6 class="text-h6 mb-3">Opciones</h6>
                    <div class="d-flex align-start ga-3 mb-4">
                      <ZTextField v-model.number="restockQty" type="number" label="Agregar al stock" min="1" density="compact" hide-details />
                      <VBtn prepend-icon="check" height="40" :disabled="!restockQty || restockQty < 1" @click="restock">Confirmar</VBtn>
                    </div>
                    <div class="d-flex flex-column ga-1 text-body-1">
                      <span>Stock disponible: <strong class="text-high-emphasis">{{ inventory.inStock }}</strong></span>
                      <span>En tránsito: <strong class="text-high-emphasis">{{ inventory.transit }}</strong></span>
                      <span>Última reposición: <strong class="text-high-emphasis">{{ inventory.lastRestock }}</strong></span>
                      <span>Stock total histórico: <strong class="text-high-emphasis">{{ inventory.lifetime.toLocaleString('es') }}</strong></span>
                    </div>
                  </VWindowItem>
                  <VWindowItem value="shipping">
                    <h6 class="text-h6 mb-3">Tipo de envío</h6>
                    <ZRadioGroup v-model="shipping" hide-details>
                      <ZRadio value="seller" class="mb-3">
                        <template #label>
                          <span><span class="d-block text-high-emphasis">Lo envía el vendedor</span><span class="text-body-2">Tú te encargas de la entrega. Cualquier daño o retraso puede generar un cargo.</span></span>
                        </template>
                      </ZRadio>
                      <ZRadio value="company">
                        <template #label>
                          <span><span class="d-block text-high-emphasis">Lo envía la tienda <VChip size="x-small" color="warning" class="ms-1">Recomendado</VChip></span><span class="text-body-2">Por una pequeña tarifa, nos encargamos de todo el proceso de entrega.</span></span>
                        </template>
                      </ZRadio>
                    </ZRadioGroup>
                  </VWindowItem>
                  <VWindowItem value="delivery">
                    <h6 class="text-h6 mb-3">Entrega global</h6>
                    <ZRadioGroup v-model="delivery" hide-details>
                      <ZRadio value="worldwide" class="mb-3">
                        <template #label><span><span class="d-block text-high-emphasis">Envío a todo el mundo</span><span class="text-body-2">Solo disponible si la tienda se encarga del envío.</span></span></template>
                      </ZRadio>
                      <ZRadio value="selected" class="mb-3" label="Países seleccionados" />
                      <ZRadio value="local">
                        <template #label><span><span class="d-block text-high-emphasis">Entrega local</span><span class="text-body-2">Solo a tu país de residencia.</span></span></template>
                      </ZRadio>
                    </ZRadioGroup>
                    <ZSelect v-if="delivery === 'selected'" v-model="deliveryCountries" :items="['Perú', 'Colombia', 'México', 'Chile', 'Argentina', 'Ecuador', 'Bolivia']" label="Países" multiple chips closable-chips class="mt-4" />
                  </VWindowItem>
                  <VWindowItem value="attributes">
                    <h6 class="text-h6 mb-3">Atributos</h6>
                    <ZCheckbox v-model="attributes.fragile" label="Producto frágil" hide-details density="compact" />
                    <ZCheckbox v-model="attributes.biodegradable" label="Biodegradable" hide-details density="compact" />
                    <ZCheckbox v-model="attributes.frozen" label="Producto congelado" hide-details density="compact" />
                    <ZCheckbox v-model="attributes.expiry" label="Tiene fecha de vencimiento" hide-details density="compact" />
                    <ZTextField v-if="attributes.expiry" v-model="attributes.expiryDate" type="date" label="Fecha de vencimiento" class="mt-3" style="max-inline-size: 240px;" />
                  </VWindowItem>
                  <VWindowItem value="advanced">
                    <h6 class="text-h6 mb-3">Avanzado</h6>
                    <VRow>
                      <VCol cols="12" sm="6"><ZSelect v-model="advanced.idType" :items="['ISBN', 'UPC', 'EAN', 'GTIN']" label="Tipo de identificador" /></VCol>
                      <VCol cols="12" sm="6"><ZTextField v-model="advanced.id" label="Identificador del producto" /></VCol>
                    </VRow>
                  </VWindowItem>
                </VWindow>
              </VCol>
            </VRow>
          </VCardText>
        </ZCard>
      </VCol>

      <VCol cols="12" md="4">
        <!-- Precio -->
        <ZCard title="Precio" class="mb-6">
          <VCardText class="d-flex flex-column ga-4">
            <ZTextField v-model.number="p.price" label="Precio base" type="number" prefix="$" :rules="[positive]" />
            <ZTextField v-model.number="p.discountPrice" label="Precio con descuento" type="number" prefix="$" :rules="[belowPrice]" />
            <ZCheckbox v-model="chargeTax" label="Cobrar impuestos en este producto" hide-details density="compact" />
            <div class="d-flex align-center justify-space-between">
              <span class="text-body-1 text-high-emphasis">En stock</span>
              <ZSwitch v-model="p.inStock" hide-details density="compact" aria-label="En stock" />
            </div>
          </VCardText>
        </ZCard>

        <!-- Organizar -->
        <ZCard title="Organizar">
          <VCardText class="d-flex flex-column ga-4">
            <ZSelect v-model="vendor" :items="vendors" label="Proveedor" clearable />
            <div class="d-flex align-start ga-3">
              <ZSelect v-model="p.categoryId" :items="categories" item-title="name" item-value="id" label="Categoría" :rules="[(v: number) => !!v || 'Elige una categoría']" />
              <VBtn icon variant="tonal" rounded="lg" size="48" aria-label="Crear categoría" @click="catDrawer = true"><VIcon icon="plus" /></VBtn>
            </div>
            <ZSelect v-model="collection" :items="['Temporada de verano', 'Más vendidos', 'Novedades', 'Ofertas']" label="Colección" clearable />
            <ZSelect v-model="p.status" :items="['Publicado', 'Programado', 'Inactivo']" label="Estado" />
            <ZCombobox v-model="p.tags" label="Etiquetas" multiple chips closable-chips hint="Escribe y presiona Enter" persistent-hint />
          </VCardText>
        </ZCard>
      </VCol>
    </VRow>
  </VForm>

  <CategoryDrawer v-model="catDrawer" @saved="c => { p.categoryId = c.id; notify(`Categoría “${c.name}” creada`) }" />
  <ZDialog v-model="urlDialog" title="Agregar imagen desde URL" size="sm">
    <ZTextField v-model="imageUrl" label="URL de la imagen" placeholder="https://…" autofocus @keydown.enter="addUrl" />
    <template #actions>
      <VBtn variant="tonal" color="secondary" @click="urlDialog = false">Cancelar</VBtn>
      <VBtn :disabled="!/^https?:\/\/\S+$/.test(imageUrl)" @click="addUrl">Agregar</VBtn>
    </template>
  </ZDialog>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
