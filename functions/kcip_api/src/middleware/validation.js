'use strict';

const { HTTP_STATUS, ERROR_CODES } = require('../constants/http');
const { AppError } = require('../utils/errors');

/**
 * Adapts a synchronous or asynchronous validator to Express middleware.
 * A validator must return an array of validation failures or throw an error.
 */
const validate = (validator) => async (req, res, next) => {
    try {
        const errors = await validator(req);
        if (Array.isArray(errors) && errors.length > 0) {
            throw new AppError('Request validation failed.', {
                statusCode: HTTP_STATUS.BAD_REQUEST,
                code: ERROR_CODES.VALIDATION_ERROR,
                details: errors
            });
        }
        next();
    } catch (error) {
        next(error);
    }
};

module.exports = { validate };
