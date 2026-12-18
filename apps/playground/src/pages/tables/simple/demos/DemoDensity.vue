<script setup lang="ts">
import { products } from '../data'
</script>

<template>
  <VTable density="compact">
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
      <tr v-for="p in products" :key="p.name">
        <td class="text-high-emphasis">{{ p.name }}</td>
        <td>{{ p.category }}</td>
        <td class="text-end">{{ p.stock }}</td>
        <td class="text-end">${{ p.price.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</td>
        <td class="text-end">{{ p.sales }}</td>
      </tr>
    </tbody>
  </VTable>
</template>
