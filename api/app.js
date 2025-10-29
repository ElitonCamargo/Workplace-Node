import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
// Rotas
import routes from './routes/index.js';


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


// Rotas públicas
app.get('/',(req,res)=>{
    const rootDomain = req.protocol + '://' + req.get('host');
    res.status(200).json({     
        status_server: 'ok',
        dominio_raiz : rootDomain,
        atualização: '14/09/2024 - 18:42',
        rotas:{
            'GET - teste': `${rootDomain}/api/teste`
        }
    });
});

app.use('/', routes);

const PORT = 3000;
app.listen(PORT,()=>{
    console.log('Sistema inicializado: ', `Acesso: http://localhost:${PORT}`);
});
