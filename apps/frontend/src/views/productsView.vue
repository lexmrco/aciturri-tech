<template>
  <div class="products-page">
    <div class="products-page__header">
      <h2 class="products-page__title">Productos</h2>
      <p class="products-page__subtitle">Gestiona tu catálogo de productos</p>
    </div>

    <div class="products-page__controls">
      <ProductFilter :categories="categories" v-model:filter="filter" />
    </div>

    <div class="products-page__grid">
      <!-- ERROR -->
      <template v-if="error">
        <ErrorState :message="error" @retry="fetchProducts"/>
      </template>
  
      <template v-else-if="loading">
        <p>Loading...</p>
      </template>

      <template v-else>
        <EmptyState v-if="filteredProducts.length === 0"  />

        <ProductCard
          v-for="p in filteredProducts"
          :key="p.id"
          :product="p"
          @view="openProductDetail"
          @delete="openDeleteModal"
        />
        <ProductDetailModal
          :visible="showModal"
          :product="selectedProduct"
          @close="closeProductDetail"
        />
        <ConfirmModal
          :visible="showDeleteModal"
          title="Eliminar producto"
          :message="`¿Deseas eliminar ${productToDelete?.name}?`"
          @confirm="confirmDeleteProduct"
          @cancel="closeDeleteModal"
        />
      </template>
    </div>
  </div>
</template>

<script setup>
import { useProductsPage } from '../composables/useProductsPage'

import ProductCard from '../components/ProductCard/ProductCard.vue'
import ProductFilter from '../components/ProductFilter/ProductFilter.vue'
import EmptyState from '../components/EmptyState/EmptyState.vue'
import ErrorState from '../components/ErrorState/ErrorState.vue'
import ProductDetailModal from '../components/ProductDetailModal/ProductDetailModal.vue'
import ConfirmModal from '../components/ConfirmModal/ConfirmModal.vue'

const {
  categories,
  loading,
  filter,
  filteredProducts,
  error,
  fetchProducts,
  
  // MODAL
  selectedProduct,
  showModal,
  openProductDetail,
  closeProductDetail,
  // DELETE Modal
  showDeleteModal,
  productToDelete,
  openDeleteModal,
  closeDeleteModal,
  confirmDeleteProduct
} = useProductsPage()

</script>

<style lang="scss">
@use '../styles/pages/_products.scss';
</style>

