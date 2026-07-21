'use strict';

const { nowIso } = require('./date');

const successResponse = ({ data = null, message, requestId }) => ({
    success: true,
    data,
    ...(message ? { message } : {}),
    meta: { requestId, timestamp: nowIso() }
});

const errorResponse = ({ code, message, details, requestId }) => ({
    success: false,
    error: {
        code,
        message,
        ...(details ? { details } : {})
    },
    meta: { requestId, timestamp: nowIso() }
});

module.exports = { successResponse, errorResponse };
