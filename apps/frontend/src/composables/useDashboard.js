import { onMounted } from 'vue'

import { storeToRefs } from 'pinia'

import { useProductsStore } from '../stores/products'
import { useDashboardStore } from '../stores/dashboard'

/**
 * Composable para gestionar la lógica del dashboard
 * @returns {Object} Objeto con las propiedades y métodos para gestionar el dashboard
 */
export function useDashboard() {

  const productsStore =
    useProductsStore()

  const dashboardStore =
    useDashboardStore()

  const {
    loading,
    error
  } = storeToRefs(productsStore)

  const {
    stats,
    categoryStats,
    recentProducts
  } = storeToRefs(dashboardStore)

  /**
   * Carga los datos necesarios para el dashboard
   * Verifica si los productos ya están cargados para evitar llamadas innecesarias
   */
  async function loadDashboard() {

    if (
      !productsStore.products.length
    ) {

      await productsStore.fetchProducts()
    }
  }

    /**
     * Reintenta cargar los datos del dashboard en caso de error
     * Útil para mostrar un botón de "Reintentar" en la UI cuando hay un error
     * Llama a loadDashboard para volver a intentar cargar los datos
     */
    async function retry() {
      await loadDashboard()
    }

    onMounted(loadDashboard)

    return {
      stats,
      categoryStats,
      recentProducts,

      loading,
      error,

      retry
    }
}