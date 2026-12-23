SHELL := /bin/bash

.PHONY: help dev-up dev-down prod-up prod-down reset nuke

help:
	@echo "================ SEED-ALS Portal Commands ================"
	@echo ""
	@echo "Local:"
	@echo "  dev-up         - Build and start the portal at http://localhost:3000"
	@echo "  dev-down       - Stop the local portal"
	@echo ""
	@echo "Production:"
	@echo "  prod-up        - Build and start the production deployment"
	@echo "  prod-down      - Stop the production deployment"
	@echo ""
	@echo "Cleanup:"
	@echo "  reset          - DANGER: Remove the local container and its volumes"
	@echo "  nuke           - DANGER: Same as reset, and also remove the image"
	@echo ""
	@echo "=========================================================="

# Build and start the portal locally
dev-up:
	@echo "Building and starting the portal at http://localhost:3000 ..."
	docker compose -f docker-compose.yml up -d --build

# Stop the local portal
dev-down:
	@echo "Stopping the local portal..."
	docker compose -f docker-compose.yml down

# Start production deployment
prod-up:
	@echo "Building and starting production stage..."
	docker compose -f docker-compose.prod.yml build stage
	docker compose -f docker-compose.prod.yml up -d

# Stop production deployment
prod-down:
	@echo "Stopping production stage..."
	docker compose -f docker-compose.prod.yml down

# Remove the container and its volumes
reset:
	@echo "Warning: This will remove the container and its volumes."
	@read -p "Are you sure you want to continue? [y/N] " confirm; \
	if [ "$$confirm" = "y" ] || [ "$$confirm" = "Y" ]; then \
		docker compose -f docker-compose.yml down -v; \
	else \
		echo "Operation cancelled"; \
	fi

# Remove the container, its volumes AND the image
nuke:
	@echo "DANGER: This will remove the container, its volumes AND the Docker image."
	@read -p "Are you absolutely sure? [y/N] " confirm; \
	if [ "$$confirm" = "y" ] || [ "$$confirm" = "Y" ]; then \
		docker compose -f docker-compose.yml down -v --rmi all; \
	else \
		echo "Operation cancelled"; \
	fi
