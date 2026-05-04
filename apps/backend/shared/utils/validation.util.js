const AppError = require('../errors/AppError')

const MESSAGES = require('../constants/messages.constant')

function validateRequiredString(value, fieldName) {

    if (
        !value ||
        typeof value !== 'string' ||
        !value.trim()
    ) {
        throw new AppError(MESSAGES.REQUIRED_FIELD(fieldName), 400)
    }

    return value.trim()
}

function validatePositiveNumber(value, fieldName) {

    const parsedValue = Number(value)

    if (isNaN(parsedValue) || parsedValue < 0) {
        throw new AppError(MESSAGES.INVALID_FIELD(fieldName), 400)
    }

    return parsedValue
}

module.exports = {
  validateRequiredString,
  validatePositiveNumber
}