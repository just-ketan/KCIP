'use strict';

module.exports = Object.freeze({
    HTTP_STATUS: Object.freeze({
        OK: 200,
        CREATED: 201,
        BAD_REQUEST: 400,
        NOT_FOUND: 404,
        PAYLOAD_TOO_LARGE: 413,
        INTERNAL_SERVER_ERROR: 500
    }),
    ERROR_CODES: Object.freeze({
        VALIDATION_ERROR: 'VALIDATION_ERROR',
        ROUTE_NOT_FOUND: 'ROUTE_NOT_FOUND',
        PAYLOAD_TOO_LARGE: 'PAYLOAD_TOO_LARGE',
        INTERNAL_ERROR: 'INTERNAL_ERROR'
    })
});
