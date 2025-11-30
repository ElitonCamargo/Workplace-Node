# Nome do container do MySQL no Docker
CONTAINER_NAME=wp_mysql
DB_USER=root
DB_PASS=root
DB_NAME=db_workplace

# Caminho para os arquivos SQL
DROPS=./mysql/drops.sql
SCHEMA=./mysql/schema.sql
SEED=./mysql/seed.sql

# Apaga tudo existentes no banco de dados
db-drop:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) < $(DROPS)

# Reseta a estrutura do banco de dados
db-reset:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) < $(SCHEMA)

# Incluir dados iniciais ao banco ( dados iniciais)
db-seed:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) < $(SEED)

# Gerar arquivos de documentação da API
api-docs:
	docker exec -i wp_api npm run docs
	
# Inicia os containers do Docker
docker-up:
	docker compose up -d

# Para os containers do Docker
docker-down:
	docker compose down

# Reinicia os containers do Docker
docker-restart: 
	docker compose down
	docker compose up -d

# Verifica os logs dos containers
docker-logs:
	docker compose logs -f --tail=100

# Verificar contêineres em execução
docker-ps:
	docker ps

# Helps
help:
	@echo "Comandos disponíveis:"
	@echo "  db-drop         - Apaga tudo existente no banco de dados"
	@echo "  db-reset        - Reseta a estrutura do banco de dados"
	@echo "  db-seed         - Inclui dados iniciais ao banco"
	@echo "  docker-up       - Inicia os containers do Docker"
	@echo "  docker-down     - Para os containers do Docker"
	@echo "  docker-restart  - Reinicia os containers do Docker"
	@echo "  docker-logs     - Verifica os logs dos containers"
	@echo "  docker-ps       - Verificar contêineres em execução"