// *** Configuração do banco de dados ****
import dotenv from 'dotenv';
import { strToBool } from '../utils/convert.js';
dotenv.config();

const env = process.env;

export default {
    host        : env.DB_HOST,
    database    : env.DB_NAME,
    port        : parseInt(env.DB_PORT, 10),
    user        : env.DB_USER,
    password    : env.DB_PASS,
    waitForConn : strToBool(env.DB_WAITFORCONN),
    connLimit   : parseInt(env.DB_CONNLIMIT,10),   
    queueLimit  : parseInt(env.DB_QUEUELIMIT,10),  
    connTimeout : parseInt(env.DB_CONNTIMEOUT,10)  
};

