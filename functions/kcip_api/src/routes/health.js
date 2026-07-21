'use strict';

const { Router } = require('express');
const config = require('../config');

const router = Router();

router.get('/', (req, res) => res.success({
    status: 'ok',
    service: config.serviceName,
    version: config.serviceVersion
}));

module.exports = router;
