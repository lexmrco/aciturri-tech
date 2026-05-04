const JsonProductRepository = require('../../persistence/JsonProductRepository')

const GetAllProducts = require('../../../application/use-cases/GetAllProducts')
const GetProductById = require('../../../application/use-cases/GetProductById')
const CreateProduct = require('../../../application/use-cases/CreateProduct')
const UpdateProduct = require('../../../application/use-cases/UpdateProduct')
const DeleteProduct = require('../../../application/use-cases/DeleteProduct')

const repository = new JsonProductRepository()

const getAllProductsUseCase = new GetAllProducts(repository)
const getProductByIdUseCase = new GetProductById(repository)
const createProductUseCase = new CreateProduct(repository)
const updateProductUseCase = new UpdateProduct(repository)
const deleteProductUseCase = new DeleteProduct(repository)

async function getAll(req, res, next) {
  try {
    const products = await getAllProductsUseCase.execute()

    res.json(products)

  } catch (error) {
    next(error)
  }
}

async function getById(req, res, next) {
  try {
    const product = await getProductByIdUseCase.execute(
      Number(req.params.id)
    )

    res.json(product)

  } catch (error) {
    next(error)
  }
}

async function create(req, res, next) {
  try {
    const product = await createProductUseCase.execute(req.body)

    res.status(201).json(product)

  } catch (error) {
    next(error)
  }
}

async function update(req, res, next) {
  try {
    const product = await updateProductUseCase.execute(
      Number(req.params.id),
      req.body
    )

    res.json(product)

  } catch (error) {
    next(error)
  }
}

async function remove(req, res, next) {
  try {
    await deleteProductUseCase.execute(
      Number(req.params.id)
    )

    res.status(204).send()

  } catch (error) {
    next(error)
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
}