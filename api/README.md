## API Workplace Node

### Visão Geral
API para gerenciamento de usuários, perfis profissionais, postagens, categorias, comentários, avaliações e sessões.
Autenticação via token (Bearer) obtido em `POST /api/user/login`.

Base URL: `http://localhost:3000/api`

### Autenticação
1. Criar usuário: `POST /api/user` (body com name, email, password).
2. Login: `POST /api/user/login` -> retorna `{ token, validity, user }`.
3. Usar `Authorization: Bearer <token>` nas rotas privadas.

### Rotas Públicas (somente leitura)
- `GET /api/user/email/:email` (necessita login? não – ajustar conforme regra de negócio se quiser restringir.)
- `GET /api/categories` / `GET /api/categories/:id`
- `GET /api/posts` / `GET /api/posts/:id`
- `GET /api/profiles` / `GET /api/profiles/:id`
- `GET /api/comments` / `GET /api/comments/:id`
- `GET /api/reviews` / `GET /api/reviews/:id`

Essas rotas permitem navegação de portfólio e exibição de conteúdo.

### Rotas Protegidas (requer Bearer token)
Agrupadas por recurso após aplicação de `authenticate`:

Usuário:
- `POST /api/user/login`
- `PATCH /api/user/validate/:id`
- CRUD: `GET /api/user`, `GET /api/user/:id`, `POST /api/user`, `PUT/PATCH /api/user/:id`, `DELETE /api/user/:id`, `POST /api/user/restore/:id`

Postagens:
- Criar/editar/excluir/restaurar: `POST /api/posts`, `PUT/PATCH /api/posts/:id`, `DELETE /api/posts/:id`, `POST /api/posts/restore/:id`

Perfis profissionais:
- CRUD + restore: `POST /api/profiles`, `PUT/PATCH /api/profiles/:id`, `DELETE /api/profiles/:id`, `POST /api/profiles/restore/:id`

Comentários de Post:
- CRUD + restore: `POST /api/comments`, `PUT/PATCH /api/comments/:id`, `DELETE /api/comments/:id`, `POST /api/comments/restore/:id`

Reviews:
- CRUD: `POST /api/reviews`, `PUT/PATCH /api/reviews/:id`, `DELETE /api/reviews/:id`

Categorias:
- CRUD: `GET /api/categories`, `GET /api/categories/:id`, `POST /api/categories`, `PUT/PATCH /api/categories/:id`, `DELETE /api/categories/:id`

Likes / Favoritos / Post Categories / Review Requests / Sessions:
- Todas as rotas declaradas nos arquivos correspondentes permanecem protegidas.

### Estrutura de Validação
Cada controller usa um schema em `src/controllers/schemas/*.js` para validar `create` e `update`.
Campos `required: true` são obrigatórios em criação. Tipos: `string`, `number`, `boolean`, `object`.

### Exemplo de Requisição Autenticada
```bash
curl -H "Authorization: Bearer <TOKEN>" http://localhost:3000/api/posts
```

### Extensões Futuras
Agora implementado:
- Paginação e ordenação via query: `?limit=50&offset=0&orderBy=id&order=ASC`
- Filtros via query (exemplo): `?filters={"city":"São Paulo"}` (enviar JSON codificado) ou expansão futura.
- Cache Redis automático (TTL 300s) para listagens e itens públicos.

### Erros Comuns
- 400: validação de payload.
- 401: token ausente ou inválido.
- 404: recurso não encontrado.
- 500: falha não tratada.

### Observações
Se quiser tornar categorias públicas de leitura, mover `GET /api/categories` e `GET /api/categories/:id` antes de `router.use(authenticate)` em `categoryRoutes.js`.
