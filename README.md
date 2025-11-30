## Documentação JSDoc

Este projeto utiliza JSDoc para documentar Models, Controllers, Middlewares, Utils e Rotas.

### Gerar Documentação

Instale dependências (se ainda não instalou):

```bash
cd api
npm install
```

Gerar docs:

```bash
npm run docs
```

Os arquivos HTML serão gerados em `api/docs`.

### Escopo Documentado
- BaseModel & BaseController (métodos CRUD e paginação)
- Models de domínio (User, Session, Post, Profile, Category, Review, Comment, etc.)
- Controllers correspondentes
- Middlewares (`authenticate`, `cacheList`, `cacheItem`, `invalidatePrefix`)
- Utils (`crypt`, `convert`, `helpers`, `responses`)
- Arquivos de rotas (descrição de acesso público/privado)

### Ajustes Futuros
- Expandir descrições de parâmetros complexos (filtros dinâmicos em `findAll`)
- Adicionar exemplos de uso nas rotas principais
- Publicar documentação estática via CI/CD

