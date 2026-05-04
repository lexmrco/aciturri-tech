<template>
  <div class="dashboard">
    <div class="dashboard__header">
      <h2 class="dashboard__title">Dashboard</h2>
      <p class="dashboard__subtitle">Resumen general de productos</p>
    </div>
    <!-- ERROR -->
    <template v-if="error">
      <ErrorState :message="error" @retry="retry"/>
    </template>
  
    <template v-else-if="loading">
      <p>Loading...</p>
    </template>

    <template v-else>
      <div class="dashboard__stats">
        <StatCard
            v-for="stat in stats"
            :key="stat.id"
            :title="stat.title"
            :value="stat.value"
            :icon="stat.icon"
            :color="stat.color"
        />
        </div>

        <div class="dashboard__sections">
            <div class="dashboard__section">
                <h3 class="dashboard__section-title">Categorías más populares</h3>
                <CategoryChart :categories="categoryStats" />
            </div>

            <div class="dashboard__section">
                <h3 class="dashboard__section-title">Productos recientes</h3>
                <RecentProducts :products="recentProducts" />
            </div>
        </div>
    </template>
  </div>
</template>

<script setup>
import { useDashboard } from '../composables/useDashboard'

import StatCard from '../components/Dashboard/StatCard.vue'
import CategoryChart from '../components/Dashboard/CategoryChart.vue'
import RecentProducts from '../components/Dashboard/RecentProducts.vue'
import ErrorState from '../components/ErrorState/ErrorState.vue'

const {
  stats,
  categoryStats,
  recentProducts,
  loading,
  error,
  retry
} = useDashboard()

</script>

<style lang="scss">
@use '../styles/pages/_dashboard.scss';
</style>

