'use strict';

const express = require('express');
const healthRouter = require('./health');
const v1Router = require('./v1');

const registerRoutes = (app) => {
    const router = express.Router();

    router.get('/', (req, res) => {
        res.success({
            service: 'KCIP API',
            version: '1.0.0',
            status: 'running',
            endpoints: {
                health: '/health',
                api: '/api/v1'
            }
        });
    });

    router.use('/health', healthRouter);
    router.use('/api/v1', v1Router);

    app.use(router);
};

module.exports = registerRoutes;