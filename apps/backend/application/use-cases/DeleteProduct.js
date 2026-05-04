const AppError = require('../../shared/errors/AppError')
const Product = require('../../domain/entities/Product')

const MESSAGES = require('../../shared/constants/messages.constant')
const { validateRequiredString } = require('../../shared/utils/validation.util')

class DeleteProduct {

    constructor(productRepository) {
        this.productRepository = productRepository
    }

    async execute(id) {
        // Usuario que elimina el producto (en un caso real, se obtendría del contexto de autenticación)
        const deletedBy = 'system' // Placeholder, en un caso real se debería obtener del contexto de autenticación


        // Validaciones. Usuario que elimina
        const validateDeletedBy = validateRequiredString(deletedBy, 'DeletedBy')
        // Validar que exista el producto
        const product = await this.productRepository.findById(id)

        if (!product) {
            throw new AppError(MESSAGES.PRODUCT_NOT_FOUND, 404)
        }

        // Aplicar consideraciones de la entidad para eliminar (deshabilitar)
        const productToDelete = product ? new Product(product) : null
        productToDelete.disable(validateDeletedBy)
        
        return this.productRepository.update(id, productToDelete.toJSON())
    }
}

module.exports = DeleteProduct