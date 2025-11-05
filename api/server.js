// api/server.js
import express from 'express';

import app from './src/app.js';

const server = express();

server.use(app);

const PORT = 3000;
server.listen(PORT,()=>{
    console.log('Sistema inicializado: ', `Acesso: http://localhost:${PORT}`);
});
