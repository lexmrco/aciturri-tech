const MESSAGES = {

  REQUIRED_FIELD: field =>
    `${field} is required`,

  INVALID_FIELD: field =>
    `${field} is invalid`,

  ALREADY_EXISTS: entity =>
    `${entity} already exists`,

  PRODUCT_ALREADY_EXISTS:
    'Product already exists for this category',

  PRODUCT_NOT_FOUND:
    'Product not found',

  INTERNAL_SERVER_ERROR:
    'Internal server error',

  INVALID_ID:
    'Invalid ID',

  ROUTE_NOT_FOUND:
    'Route not found'
}

module.exports = MESSAGES