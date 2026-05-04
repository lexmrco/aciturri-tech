const ProductRepository = require('../../domain/ports/ProductRepository')

const fs = require('fs').promises
const path = require('path')

const DB_PATH = path.join(
    __dirname,
    '../data/database.json'
)

class JsonProductRepository extends ProductRepository {

    async readDatabase() {

        try {

        const data = await fs.readFile(DB_PATH, 'utf8')

        return JSON.parse(data)

        } catch (error) {

            if (error.code === 'ENOENT') {

                const initialData = {
                    products: []
                }

                await fs.writeFile(
                    DB_PATH,
                    JSON.stringify(initialData, null, 2)
                )

                return initialData
            }

            throw error
        }
    }

    async writeDatabase(data) {
        await fs.writeFile(
            DB_PATH,
            JSON.stringify(data, null, 2)
        )
    }

    async findAll() {
        const db = await this.readDatabase()
        return db.products.filter(p => p.enabled !== false)
    }

    async findById(id) {

        const db = await this.readDatabase()

        const product = db.products.find(p => p.id === id && p.enabled !== false)
        return product
    }

    async findByNameAndCategory(name, category) {

        const db = await this.readDatabase()

        const product = db.products.find(p =>
            p.name.toLowerCase() === name.toLowerCase() &&
            p.category.toLowerCase() === category.toLowerCase()
        )
        return product
    }

    async findByNameAndCategoryUpdated(id, name, category) {

        const db = await this.readDatabase()

        const product = db.products.find(
        p =>
            p.id !== id &&
            p.name.toLowerCase() === name.toLowerCase() &&
            p.category.toLowerCase() === category.toLowerCase()
        )
        return product
    }

    async create(data) {
        const db = await this.readDatabase()

        // Incrementar ID
        const nextId = db.products.length > 0
            ? Math.max(
                ...db.products.map(p => p.id)
            ) + 1
            : 1

        const newProduct = { ...data, id: nextId }

        db.products.push(newProduct)
        await this.writeDatabase(db)

        return newProduct
    }

    async update(id, updatedData) {

        const db = await this.readDatabase()

        const productIndex = db.products.findIndex(p => p.id === id)

        if (productIndex === -1) {
            return null
        }

        db.products[productIndex] = {
            ...db.products[productIndex],
            ...updatedData
        }

        await this.writeDatabase(db)

        return db.products[productIndex]
    }

    async delete(id, deletedBy) {

        const db = await this.readDatabase()

        const productIndex = db.products.findIndex(p => p.id === id)

        if (productIndex === -1) {
            return null
        }

        const currentDate = new Date().toISOString()

        db.products[productIndex] = {

            ...db.products[productIndex],

            enabled: false,

            updatedAt: currentDate,

            updatedBy: deletedBy
        }

        await this.writeDatabase(db)

        return db.products[productIndex]
    }
}

module.exports = JsonProductRepository