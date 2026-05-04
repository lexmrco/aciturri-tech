import { defineStore } from 'pinia'
import { computed } from 'vue'

import { useProductsStore } from './products'

/**
 * Store para gestionar los datos y lógica del dashboard
 * Deriva métricas y estadísticas a partir de los productos cargados en el store de productos
 */
export const useDashboardStore = defineStore(
  'dashboard',
  () => {

    const productsStore = useProductsStore()

    // =========================
    // BASIC METRICS
    // =========================
    /**
     * Total de productos
     */
    const totalProducts = computed(() => {
      return productsStore.products.length
    })

      /**
       * Número de productos activos (enabled)
       * Se filtran los productos para contar solo aquellos que están habilitados
       * Esto es un ejemplo de cómo derivar una métrica específica a partir de los datos del store de productos
       */
    const activeProducts = computed(() => {

      return productsStore.products.filter(
        p => p.enabled
      ).length
    })

      /**
       * Precio promedio de los productos
       * Se calcula sumando los precios de todos los productos y dividiendo por el número total de productos
       * Se formatea a 2 decimales para mostrarlo como un valor monetario
       * Si no hay productos, se devuelve '0.00' para evitar división por cero
       * Esta métrica es útil para mostrar un resumen del precio promedio en el dashboard
       */
      const averagePrice = computed(() => {

        if (!productsStore.products.length) {
          return '0.00'
        }

        const total =
          productsStore.products.reduce(
            (sum, product) => {
              return sum + (product.price || 0)
            },
            0
          )

        return (
          total /
          productsStore.products.length
        ).toFixed(2)
      })

    // =========================
    // STATS CARDS
    // =========================

    /**
     * Métricas principales para mostrar en las cards del dashboard
     * Cada objeto representa una card con un título, valor, icono y color
     * Se derivan a partir de los datos del store de productos utilizando las métricas calculadas anteriormente
     */
    const stats = computed(() => [
      {
        id: 1,
        title: 'Total Productos',
        value: totalProducts.value,
        icon: 'pi pi-box',
        color: 'primary'
      },
      {
        id: 2,
        title: 'Categorías',
        value:
          productsStore.categories.length,

        icon: 'pi pi-tags',
        color: 'secondary'
      },
      {
        id: 3,
        title: 'Precio Promedio',
        value: averagePrice.value,
        icon: 'pi pi-euro',
        color: 'accent'
      },
      {
        id: 4,
        title: 'Productos Activos',
        value: activeProducts.value,
        icon: 'pi pi-check-circle',
        color: 'success'
      }
    ])

    // =========================
    // CATEGORY STATS
    // =========================

    const categoryStats = computed(() => {

      const categoryCount = {}

      productsStore.products.forEach(
        product => {

          const category =
            product.category ||
            'Sin categoría'

          categoryCount[category] =
            (categoryCount[category] || 0) + 1
        }
      )

      return Object.entries(categoryCount)
        .map(([name, count]) => ({
          name,
          count
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)
    })

    // =========================
    // RECENT PRODUCTS
    // =========================

    /**
     * Productos recientes
     * Se ordenan los productos por fecha de creación (createdAt) de forma descendente y se toman los 5 más recientes
     */
    const recentProducts = computed(() => {

      return [
        ...productsStore.products
      ]
      .sort(
        (a, b) =>
          new Date(b.createdAt) -
          new Date(a.createdAt)
      )
      .slice(0, 5)
    })

    return {

      stats,
      averagePrice,
      categoryStats,
      recentProducts
    }
  }
)