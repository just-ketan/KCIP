'use strict';

const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });

const parsePort = (value) => {
    const port = Number.parseInt(value, 10);
    return Number.isInteger(port) && port > 0 && port <= 65535 ? port : 3000;
};

module.exports = Object.freeze({
    environment: process.env.NODE_ENV || 'development',
    port: parsePort(process.env.PORT),
    corsOrigin: process.env.CORS_ORIGIN || '*',
    requestBodyLimit: process.env.REQUEST_BODY_LIMIT || '1mb',
    apiVersion: 'v1',
    serviceName: 'kcip-api',
    serviceVersion: process.env.npm_package_version || '1.0.0'
});
