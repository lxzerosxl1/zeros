<script setup lang="ts">
import { products } from '../data'

// Más filas para que se note el desplazamiento
const rows = [...products, ...products.map(p => ({ ...p, name: `${p.name} (pack x3)`, price: p.price * 2.7, stock: Math.round(p.stock / 3) }))]
</script>

<template>
  <VTable height="250" fixed-header>
    <thead>
      <tr>
        <th>Producto</th>
        <th>Categoría</th>
        <th class="text-end">Stock</th>
        <th class="text-end">Precio</th>
        <th class="text-end">Ventas</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="p in rows" :key="p.name">
        <td class="text-high-emphasis">{{ p.name }}</td>
        <td>{{ p.category }}</td>
        <td class="text-end">{{ p.stock }}</td>
        <td class="text-end">${{ p.price.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</td>
        <td class="text-end">{{ p.sales }}</td>
      </tr>
    </tbody>
  </VTable>
</template>
