const express = require('express')

const router = express.Router()

const productController = require('../controllers/product.controller')
const validateId = require('../middlewares/validate-id.middleware')

// GET /products
router.get('/', productController.getAll)

// GET /products/:id
router.get('/:id', validateId, productController.getById)

// POST /products
router.post('/', productController.create)

// PUT /products/:id
router.put('/:id', validateId, productController.update)

// DELETE /products/:id
router.delete('/:id', validateId, productController.remove)

module.exports = router