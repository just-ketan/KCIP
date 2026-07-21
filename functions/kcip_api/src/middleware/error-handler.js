'use strict';

const { HTTP_STATUS, ERROR_CODES } = require('../constants/http');
const { errorResponse } = require('../utils/responses');
const logger = require('../utils/logger');

module.exports = (error, req, res, next) => { // eslint-disable-line no-unused-vars
    const isPayloadTooLarge = error.type === 'entity.too.large';
    const statusCode = error.statusCode || error.status || (isPayloadTooLarge
        ? HTTP_STATUS.PAYLOAD_TOO_LARGE
        : HTTP_STATUS.INTERNAL_SERVER_ERROR);
    const code = error.code || (isPayloadTooLarge ? ERROR_CODES.PAYLOAD_TOO_LARGE : ERROR_CODES.INTERNAL_ERROR);
    const isOperational = statusCode < HTTP_STATUS.INTERNAL_SERVER_ERROR;
    const message = isOperational ? error.message : 'An unexpected error occurred.';

    logger.error('http.request.failed', {
        requestId: req.requestId,
        method: req.method,
        path: req.originalUrl,
        statusCode,
        code,
        errorName: error.name,
        ...(isOperational ? {} : { stack: error.stack })
    });

    res.status(statusCode).json(errorResponse({
        code,
        message,
        details: isOperational ? error.details : undefined,
        requestId: req.requestId
    }));
};
