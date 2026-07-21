'use strict';

const { HTTP_STATUS, ERROR_CODES } = require('../constants/http');
const { AppError } = require('../utils/errors');

module.exports = (req, res, next) => next(new AppError('The requested route does not exist.', {
    statusCode: HTTP_STATUS.NOT_FOUND,
    code: ERROR_CODES.ROUTE_NOT_FOUND
}));
