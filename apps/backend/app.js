const express = require('express')
const cors = require('cors')

const productRoutes = require(
  './infrastructure/http/routes/product.routes'
)

const errorMiddleware = require(
  './infrastructure/http/middlewares/error.middleware'
)

const notFoundMiddleware = require(
  './infrastructure/http/middlewares/not-found.middleware'
)

const app = express()

app.use(cors())

app.use(express.json())

app.use('/products', productRoutes)

app.use(notFoundMiddleware)

app.use(errorMiddleware)

module.exports = app