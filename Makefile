# Nome do container do MySQL no Docker
CONTAINER_NAME=wp_mysql
DB_USER=root
DB_PASS=root
DB_NAME=db_workplace

# Caminho para os arquivos SQL
DROPS=./api/database/mysql/drops.sql
SCHEMA=./api/database/mysql/schema.sql
SEED=./api/database/mysql/seed.sql


# Apaga e recria apenas o schema
reset-schema:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) < $(DROPS)
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) < $(SCHEMA)

# Apaga e recria o schema e popula com dados iniciais
reset-db:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) < $(SCHEMA)
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) $(DB_NAME) < $(SEED)

# Executa apenas o seed (dados iniciais)
seed:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) < $(SEED)

# Executar as migrations
db-migrate:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) < $(DROPS)
	docker compose exec api npx knex migrate:latest --knexfile config/knexfile.js
	
# Inicia os containers do Docker
docker-up:
	docker compose up -d

# Para os containers do Docker
docker-down:
	docker compose down

# Reinicia os containers do Docker
docker-restart: 
	down up

# Verifica os logs dos containers
docker-logs:
	docker compose logs -f --tail=100

# Verificar contêineres em execução
docker-ps:
	docker ps

# Helps
help:
	@echo "Comandos disponíveis:"
	@echo "  drop-tables     - Apaga as tabelas existentes no banco de dados."
	@echo "  reset-schema    - Apaga e recria apenas o schema do banco de dados."
	@echo "  reset-db        - Apaga e recria o schema e popula com dados iniciais."
	@echo "  seed            - Popula o banco de dados com dados iniciais."
	@echo "  docker-up       - Inicia os containers do Docker."
	@echo "  docker-down     - Para os containers do Docker."
	@echo "  docker-restart  - Reinicia os containers do Docker."
	@echo "  docker-logs     - Verifica os logs dos containers do Docker."
	@echo "  docker-ps       - Verifica os contêineres em execução."