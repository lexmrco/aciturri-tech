class Product {

    constructor(data = {}) {

        this.id = data.id || null

        this.name = data.name || null

        this.category = data.category || null

        this.price = data.price || 0

        this.image = data.image || null

        // Legacy compatibility

        this.enabled = data.enabled !== undefined
            ? data.enabled
            : true

        this.createdAt = data.createdAt || new Date().toISOString()

        this.createdBy = data.createdBy || 'system'

        this.updatedAt = data.updatedAt || null

        this.updatedBy = data.updatedBy || null
    }
    
    update(data, updatedBy) {

        Object.assign(this, {
            ...data
        })
        this.updatedAt = new Date().toISOString()
        this.updatedBy = updatedBy
    }

    disable(user) {
        const now = new Date().toISOString()
        this.enabled = false
        this.updatedAt = now
        this.updatedBy = user
        this.deletedAt = now
        this.deletedBy = user
    }

    restore(user) {
        this.enabled = true
        this.deletedAt = null
        this.deletedBy = null
        this.updatedAt = new Date().toISOString()
        this.updatedBy = user
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            category: this.category,
            price: this.price,
            image: this.image,
            enabled: this.enabled,
            createdAt: this.createdAt,
            createdBy: this.createdBy,
            updatedAt: this.updatedAt,
            updatedBy: this.updatedBy
        }
    }
}

module.exports = Product