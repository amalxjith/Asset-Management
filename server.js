require('dotenv').config();
const app = require('./app');
const sequelize = require("./config/database");
const logger = require("./config/logger");
const PORT = process.env.PORT || 3000;


const runServer = async () => {
    try {
        app.listen(PORT, () => {
            logger.info(`Server is running on port ${PORT}`);
        });
        await sequelize.authenticate();
        logger.info("Database connected");
    } catch (error) {
        logger.error(error);
    }
}

runServer();
