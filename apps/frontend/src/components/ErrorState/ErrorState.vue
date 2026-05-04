<template>
  <div class="error-state p-text-center">
    <i
      class="error-state__icon pi pi-exclamation-triangle"
      style="font-size:3rem"
    ></i>

    <h3 class="error-state__title">
      Ocurrió un problema
    </h3>

    <p class="error-state__message">
      {{ message }}
    </p>

    <button
      v-if="showRetry"
      class="error-state__button"
      @click="$emit('retry')"
    >
      Reintentar
    </button>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Ha ocurrido un error inesperado.'
  },

  showRetry: {
    type: Boolean,
    default: true
  }
})

defineEmits(['retry'])
</script>

<style lang="scss" scoped>
@use './ErrorState.scss';
</style>