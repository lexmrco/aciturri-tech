<template>
  <article class="product-card p-card">
    <div class="product-card__media">
      <img class="product-card__image" :src="product.image" alt="product image" />
    </div>
    <div class="product-card__body">
        <h3 class="product-card__title">{{ product.name }}</h3>
        <p class="product-card__category">{{ product.category }}</p>
        <p class="product-card__price">€ {{ product.price }}</p>
    </div>
    <div class="product-card__actions">
          <Button 
            icon="pi pi-eye" 
            size="small" 
            label="Ver" 
            rounded
            @click="onView" 
          />

          <Button
            icon="pi pi-trash"
            severity="danger"
            size="small"
            label="Eliminar"
            rounded
            @click="onDelete"
          />
      </div>
  </article>
</template>

<script setup>
const props = defineProps({ product: { type: Object, required: true } })

const emit = defineEmits(['view', 'delete'])

function onView() {
  emit('view', props.product)
}

function onDelete() {
  emit('delete', props.product)
}
</script>

<style scoped lang="scss">
@use './ProductCard.scss';
</style>