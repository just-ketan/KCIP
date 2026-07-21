'use strict';

const app = require('./src/app');
const config = require('./src/config');
const logger = require('./src/utils/logger');

/**
 * Catalyst AdvancedIO entry point. Express applications conform to the
 * Node.js request-listener contract expected by Catalyst.
 */
module.exports = app;

if (require.main === module) {
    app.listen(config.port, () => {
        logger.info('api.started', {
            environment: config.environment,
            port: config.port
        });
    });
}
