# SkillSphere API Backend Makefile

.PHONY: help setup install start dev test clean lint format

# Default target
help:
	@echo "SkillSphere API Backend Commands:"
	@echo "================================="
	@echo "setup     - Complete setup (venv, deps, database)"
	@echo "install   - Install dependencies only"
	@echo "start     - Start the API server"
	@echo "dev       - Start in development mode with auto-reload"
	@echo "test      - Run tests"
	@echo "lint      - Run code linting"
	@echo "format    - Format code"
	@echo "clean     - Clean up generated files"
	@echo "import    - Import CSV data (usage: make import CSV=path/to/file.csv)"

# Complete setup
setup:
	@echo "🚀 Setting up SkillSphere API Backend..."
	python setup.py

# Install dependencies
install:
	pip install -r requirements.txt

# Start server (production mode)
start:
	python -m app.main

# Start server (development mode)
dev:
	uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Create sample database
sample-db:
	python scripts/create_sample_db.py

# Import CSV data
import:
	@if [ -z "$(CSV)" ]; then \
		echo "❌ Please specify CSV file: make import CSV=path/to/file.csv"; \
	else \
		python scripts/import_csv.py $(CSV); \
	fi

# Run tests
test:
	pytest tests/ -v

# Lint code
lint:
	flake8 app/ --max-line-length=100
	mypy app/

# Format code
format:
	black app/
	isort app/

# Clean up
clean:
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	find . -type f -name "*.pyo" -delete
	find . -type f -name "*.pyd" -delete
	find . -type f -name ".coverage" -delete
	find . -type d -name "*.egg-info" -exec rm -rf {} +

# Health check
health:
	@curl -s http://localhost:8000/health | python -m json.tool

# Show API docs
docs:
	@echo "📚 API Documentation available at:"
	@echo "   Swagger UI: http://localhost:8000/docs"
	@echo "   ReDoc:      http://localhost:8000/redoc"