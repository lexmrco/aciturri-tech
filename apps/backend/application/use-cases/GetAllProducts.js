const Product = require('../../domain/entities/Product')

class GetAllProducts {

    constructor(productRepository) {
        this.productRepository = productRepository
    }

    async execute() {
        const products = await this.productRepository.findAll()
        return products.map(product => new Product(product))
    }
}

module.exports = GetAllProducts