import dotenv from 'dotenv';
dotenv.config();

export default {
    development: {
        client: 'mysql2',
        connection: {
            host: process.env.DB_HOST,
            user: "root",
            password: "root",
            database: process.env.DB_NAME,
            port: parseInt(process.env.DB_PORT, 10),
        },
        migrations: {
            directory: '../database/mysql/migrations',
        },
        pool: {
            min: 2,
            max: 10,
        },
    },
    production: {
        client: 'mysql2',
        connection: {
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME,
            port: parseInt(process.env.DB_PORT, 10),
        },
        migrations: {
            directory: '../../mysql/migrations',
        },
        pool: {
            min: 2,
            max: 10,
        },
    }
};
