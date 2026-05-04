import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '../stores/products'

/**
 * Composable para gestionar la lógica de la página de productos
 * @returns {Object} Objeto con las propiedades y métodos para gestionar la página de productos
 */
export function useProductsPage() {

  const store = useProductsStore()

  const {
    products,
    categories,
    loading,
    error
  } = storeToRefs(store)

  const {
    fetchProducts,
    deleteProduct
  } = store

  const filter = ref('all')

  // DETAIL MODAL
  const selectedProduct = ref(null)
  const showModal = ref(false)

  // DELETE MODAL
  const showDeleteModal = ref(false)
  const productToDelete = ref(null)

  /**
   * Productos filtrados según la categoría seleccionada
   * Si el filtro es 'all', se muestran todos los productos
   * Si no, se filtran por categoría
   */
  const filteredProducts = computed(() => {
    if (filter.value === 'all') return products.value

    return products.value.filter(
      product => product.category === filter.value
    )
  })

  // -------------------
  // MODAL ACTIONS
  // -------------------
  /**
   * Abre el modal de detalle para un producto específico
   * @param {*} product 
   */
  function openProductDetail(product) {
    selectedProduct.value = product
    showModal.value = true
  }

  /**
   * Cierra el modal de detalle
   */
  function closeProductDetail() {
    showModal.value = false
    selectedProduct.value = null
  }

  // -------------------
  // DELETE MODAL
  // -------------------
  /**
   * Abre el modal de eliminación para un producto específico
   * @param {*} product 
   */
  function openDeleteModal(product) {
    productToDelete.value = product
    showDeleteModal.value = true
  }

  /**
   * Cierra el modal de eliminación
   */
  function closeDeleteModal() {
    showDeleteModal.value = false
    productToDelete.value = null
  }

  /**
   * Confirma la eliminación del producto seleccionado
   * Llama al método deleteProduct del store y maneja el resultado
   */
  async function confirmDeleteProduct() {
    if (!productToDelete.value) return

    try {
      await deleteProduct(productToDelete.value.id)
      closeDeleteModal()
    } catch (err) {
      console.error('Error deleting product:', err)
    }
  }

  // -------------------
  // INIT
  // -------------------

  onMounted(() => {
    if (!products.value.length) {
      fetchProducts()
    }
  })

  return {
    // state
    filter,
    products,
    categories,
    loading,
    error,
    filteredProducts,

    // actions
    fetchProducts,

    // detail modal
    selectedProduct,
    showModal,
    openProductDetail,
    closeProductDetail,

    // delete modal
    showDeleteModal,
    productToDelete,
    openDeleteModal,
    closeDeleteModal,
    confirmDeleteProduct
  }
}