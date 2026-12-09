.PHONY: setup run test clean

PYTHON := .venv/bin/python

setup:
	python -m venv .venv
	$(PYTHON) -m pip install -r requirements.txt

run:
	$(PYTHON) -m uvicorn backend.main:app --reload

test:
	$(PYTHON) -m pytest

clean:
	find . -type d -name __pycache__ -prune -exec rm -rf {} +
