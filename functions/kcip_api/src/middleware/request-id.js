'use strict';

const { generateUuid } = require('../utils/uuid');

module.exports = (req, res, next) => {
    const suppliedRequestId = req.get('x-request-id');
    req.requestId = suppliedRequestId || generateUuid();
    res.setHeader('x-request-id', req.requestId);
    next();
};
