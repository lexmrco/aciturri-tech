const AppError = require('../../shared/errors/AppError')

const Product = require('../../domain/entities/Product')

const MESSAGES = require('../../shared/constants/messages.constant')

const {
    validateRequiredString,
    validatePositiveNumber
} = require(
  '../../shared/utils/validation.util'
)

class UpdateProduct {

    constructor(productRepository) {
        this.productRepository = productRepository
    }

    async execute(id, data) {
        const {
            name,
            category,
            price,
            image,
            updatedBy
        } = data

        // Validaciones

        const validatedName = validateRequiredString( name, 'Name')

        const validatedCategory = validateRequiredString(category,'Category')

        const validatedUpdatedBy = validateRequiredString(updatedBy, 'UpdatedBy')

        const validatedPrice = validatePositiveNumber(price, 'Price')

        // Validar que exista el producto
        const product = await this.productRepository.findById(id)

        if (!product) {
            throw new AppError(MESSAGES.PRODUCT_NOT_FOUND, 404)
        }

        // Validar duplicado. Si se va a actualizar que no exista otro con el mismo nombre y categoría

        const existingProduct = await this.productRepository
            .findByNameAndCategoryUpdated(
                id,
                validatedName,
                validatedCategory
            )

        if (existingProduct) {
            throw new AppError(MESSAGES.PRODUCT_ALREADY_EXISTS, 409)
        }

        // Aplicar consideraciones de la entidad para actualizar
        const productToUpdate = product ? new Product(product) : null

        productToUpdate.update({
            name: validatedName,
            category: validatedCategory,
            price: validatedPrice,
            image: image || productToUpdate.image
        }, validatedUpdatedBy)

        return this.productRepository.update(id, productToUpdate.toJSON())
    }
}

module.exports = UpdateProduct