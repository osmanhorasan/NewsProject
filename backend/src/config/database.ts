import { createPool } from 'mysql2/promise';
import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const { MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE } = process.env;

// MySQL bağlantı havuzu oluşturma
const pool = createPool({
    host: MYSQL_HOST,
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
    database: MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Sequelize ile bağlantı oluşturma
const sequelize = new Sequelize(MYSQL_DATABASE as string, MYSQL_USER as string, MYSQL_PASSWORD as string, {
    host: MYSQL_HOST,
    dialect: 'mysql'
});

export { pool, sequelize };
