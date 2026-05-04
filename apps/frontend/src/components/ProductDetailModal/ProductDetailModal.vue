<template>
  <div
    v-if="visible"
    class="product-modal"
  >
    <div
      class="product-modal__overlay"
      @click="close"
    />

    <div class="product-modal__content">
      <button class="product-modal__close" @click="close">✕</button>

      <div class="product-modal__scroll">
        <h2 class="product-modal__title">
          {{ product.name }}
        </h2>

        <img
          class="product-modal__image"
          :src="product.image"
          :alt="product.name"
        />

        <div class="product-modal__info">
          <p><strong>Categoría:</strong> {{ product.category }}</p>
          <p><strong>Precio:</strong> € {{ product.price }}</p>
          <p><strong>Creado por:</strong> {{ product.createdBy }}</p>
          <p><strong>Fecha creación:</strong> {{ product.createdAt }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  visible: Boolean,
  product: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])

function close() {
  emit('close')
}
</script>

<style scoped lang="scss">
@use './ProductDetailModal.scss';
</style>