import dotenv from 'dotenv';
import knex from 'knex';
import config from '../config/knexfile.js';

dotenv.config();

const env = process.env.NODE_ENV || 'development';

const connection = knex(config[env]);

export default connection;
