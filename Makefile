# Nome do container do MySQL no Docker
CONTAINER_NAME=lv_mysql_db
DB_USER=root
DB_PASS=root
DB_NAME=sistema_lv

# Caminho para os arquivos SQL
SCHEMA=./mysql/schema.sql
SEED=./mysql/seed.sql

# Apaga e recria apenas o schema
reset-schema:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) < $(SCHEMA)

# Apaga e recria o schema e popula com dados iniciais
reset-db:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) < $(SCHEMA)
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) < $(SEED)

# Executa apenas o seed (dados iniciais)
seed:
	docker exec -i $(CONTAINER_NAME) mysql -u $(DB_USER) -p$(DB_PASS) $(DB_NAME) < $(SEED)

# Inicia os containers do Docker
up:
	docker compose up -d

# Para os containers do Docker
down:
	docker compose down

# Reinicia os containers do Docker
restart: 
	down up

# Verifica os logs dos containers
logs:
	docker compose logs -f --tail=100