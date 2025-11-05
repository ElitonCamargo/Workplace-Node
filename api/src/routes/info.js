// api/src/routes/info.js
import express from 'express';

const router = express.Router();

router.get('/', (req,res)=>{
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

export default router;