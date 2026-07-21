'use strict';

const { successResponse } = require('../utils/responses');

module.exports = (req, res, next) => {
    res.success = (data, { statusCode = 200, message } = {}) => res.status(statusCode).json(
        successResponse({ data, message, requestId: req.requestId })
    );
    next();
};
