import { Router } from 'express';

const router = Router();

router.get('/', (req,res)=>{
    const rootDomain = req.protocol + '://' + req.get('host');
    res.status(200).json({     
        status_server: 'ok',
        dominio_raiz : rootDomain,
        atualização: '10/12/2024 - 18:42',
        rotas:{            
            'GET - buscar usuário por ID': `${rootDomain}/users/:id`,
            'GET - buscar todos os usuários': `${rootDomain}/users`,
            'POST - criar usuário': `${rootDomain}/users`
        }
    });
});

export default router;