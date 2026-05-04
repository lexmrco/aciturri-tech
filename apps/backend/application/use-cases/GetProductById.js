const AppError = require('../../shared/errors/AppError')
const Product = require('../../domain/entities/Product')

const MESSAGES = require('../../shared/constants/messages.constant')

class GetProductById {

    constructor(productRepository) {
        this.productRepository = productRepository
    }

    async execute(id) {

        const product = await this.productRepository.findById(id)

        if (!product) {
            throw new AppError(MESSAGES.PRODUCT_NOT_FOUND, 404)
        }
        return product ? new Product(product) : null
    }
}

module.exports = GetProductById