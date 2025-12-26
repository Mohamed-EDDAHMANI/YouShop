COMPOSE ?= docker-compose
SERVICE ?=

.PHONY: help build up down restart logs logs-service ps exec shell clean

help:
	@echo "Usage: make <target> [SERVICE=<service>]"
	@echo "Targets: build, up, down, restart, logs, logs-service, ps, exec, shell, clean"

build:
	$(COMPOSE) build --no-cache

up:
	$(COMPOSE) up -d --build

down:
	$(COMPOSE) down --volumes --remove-orphans

restart: down up

logs:
	$(COMPOSE) logs -f

logs-service:
	@if ($$env:SERVICE -eq $null -or $$env:SERVICE -eq "") { Write-Host "Specify SERVICE=<service>"; exit 1 }
	docker-compose logs -f $$env:SERVICE

ps:
	$(COMPOSE) ps

exec:
	@if ($$env:SERVICE -eq $null -or $$env:SERVICE -eq "") { Write-Host "Specify SERVICE=<service>"; exit 1 }
	docker-compose exec $$env:SERVICE /bin/sh

shell: exec

clean:
	$(COMPOSE) down --volumes --remove-orphans
	docker volume prune -f || true
	docker system prune -f || true

