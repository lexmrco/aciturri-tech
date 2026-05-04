<template>
  <Menubar :model="items" class="navbar">
    <template #start>
      <span class="navbar__logo">Mini Product Panel</span>
    </template>
    <template #item="{ item, props }">

      <router-link
        v-slot="{ href, navigate, isActive }"
        :to="item.to"
        custom
      >
        <a
          v-bind="props.action"
          :href="href"
          @click="navigate"
          :class="[
            'p-menuitem-link',
            {
              'p-menuitem-active':
                isActive
            }
          ]"
        >
          <span :class="item.icon" />
          <span>{{ item.label }}</span>
        </a>
      </router-link>
    </template>

    <template #end>
      <div class="navbar__user">
        <i class="pi pi-user navbar__user-icon"></i>
        <span class="navbar__user-name">{{ userStore.currentUser?.name }}</span>
      </div>
    </template>
  </Menubar>
</template>

<script setup>
import { computed } from 'vue'
import Menubar from 'primevue/menubar'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

const items = computed(() => [

  {
    label: 'Dashboard',
    icon: 'pi pi-home',
    to: '/'
  },

  {
    label: 'Productos',
    icon: 'pi pi-box',
    to: '/products'
  }
])
</script>

<style lang="scss" scoped>
@use './Navbar.scss';
</style>

