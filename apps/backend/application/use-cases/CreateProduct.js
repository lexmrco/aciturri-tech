const AppError = require('../../shared/errors/AppError')

const Product = require('../../domain/entities/Product')

const MESSAGES = require('../../shared/constants/messages.constant')

const {
    validateRequiredString,
    validatePositiveNumber
} = require(
  '../../shared/utils/validation.util'
)

class CreateProduct {

  constructor(productRepository) {
        this.productRepository = productRepository
  }

    async execute(data) {

        const {
            name,
            category,
            price,
            image,
            createdBy
        } = data

        // Validaciones

        const validatedName = validateRequiredString( name, 'Name')

        const validatedCategory = validateRequiredString(category,'Category')

        const validatedCreatedBy = validateRequiredString(createdBy, 'CreatedBy')

        const validatedPrice = validatePositiveNumber(price, 'Price')

        // Validar duplicado

        const existingProduct = await this.productRepository
            .findByNameAndCategory(
                validatedName,
                validatedCategory
            )

        if (existingProduct) {
            throw new AppError(MESSAGES.PRODUCT_ALREADY_EXISTS, 409)
        }

        const product = new Product({
            name: validatedName,
            category: validatedCategory,
            price: validatedPrice,
            image: image || 'https://placehold.co/300x200',
            createdBy: validatedCreatedBy
        })

        return this.productRepository.create(product.toJSON())
    }
}

module.exports = CreateProduct