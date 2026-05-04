<template>
  <div
    v-if="visible"
    class="confirm-modal"
  >
    <div
      class="confirm-modal__overlay"
      @click="onCancel"
    />

    <div class="confirm-modal__content">
      <h3 class="confirm-modal__title">
        {{ title }}
      </h3>

      <p class="confirm-modal__message">
        {{ message }}
      </p>

      <div class="confirm-modal__actions">
        <button
          class="confirm-modal__button confirm-modal__button--secondary"
          @click="onCancel"
        >
          Cancelar
        </button>

        <button
          class="confirm-modal__button confirm-modal__button--danger"
          @click="onConfirm"
        >
          Eliminar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  visible: Boolean,

  title: {
    type: String,
    default: 'Confirmar acción'
  },

  message: {
    type: String,
    default: '¿Deseas continuar?'
  }
})

const emit = defineEmits([
  'confirm',
  'cancel'
])

function onConfirm() {
  emit('confirm')
}

function onCancel() {
  emit('cancel')
}
</script>

<style scoped lang="scss">
@use './ConfirmModal.scss';
</style>