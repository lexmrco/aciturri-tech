class ProductRepository {
    
    async findAll() {
        throw new Error('Method not implemented')
    }

    async findById(id) {
        throw new Error('Method not implemented')
    }

    async findByNameAndCategory(
        name,
        category
    ) {
        throw new Error('Method not implemented')
    }

    async findByNameAndCategoryUpdated(id, name, category) {
        throw new Error('Method not implemented')
    }

    async create(product) {
        throw new Error('Method not implemented')
    }

    async update(id, product) {
        throw new Error('Method not implemented')
    }

    async delete(id, deletedBy) {
        throw new Error('Method not implemented')
    }
}
module.exports = ProductRepository