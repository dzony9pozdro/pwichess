# pwichess

A multiplayer web-based chess platform built with FastAPI, JavaScript and SQLite.

## Installation

### Ubuntu

Open a terminal and run:

```sh
sudo apt update
sudo apt install git docker.io docker-compose-v2
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"
```

Log out and log back in.

Verify the installation:

```sh
docker run --rm hello-world
docker compose version
```

### Windows 11

1. Open PowerShell as administrator.
2. Run:

```powershell
wsl --install
```

3. Restart your computer.
4. Open Ubuntu from the Start menu and complete its initial setup.
5. Download and install [Docker Desktop](https://www.docker.com/products/docker-desktop/).
6. Open Docker Desktop.
7. In Settings → General, enable the WSL 2 based engine.
8. In Settings → Resources → WSL Integration, enable Ubuntu.
9. Open the Ubuntu terminal and run:

```sh
sudo apt update
sudo apt install git
docker run --rm hello-world
docker compose version
```

Use the Ubuntu terminal for all subsequent commands. Keep Docker Desktop running.

### Arch Linux

```sh
sudo pacman -S git docker docker-compose docker-buildx
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"
```

Log out and log back in.

## Running the project

```sh
git clone https://github.com/dzony9pozdro/pwichess.git
cd pwichess
docker compose up --build
```

- Application: http://localhost:8000
- API documentation: http://localhost:8000/docs

Source code changes are picked up automatically.

To stop the application:

```sh
docker compose down
```

Rebuild after changing dependencies:

```sh
docker compose up --build
```

Do not use `docker compose down -v` unless you intend to delete the database volume.

## Running without Docker

Requires Python 3.14 and GNU Make.

```sh
make setup
make run
```

## Project structure

```text
backend/          Backend application
frontend/         Frontend application
tests/            Automated tests
Dockerfile        Container image configuration
compose.yaml      Container runtime configuration
requirements.txt Python dependencies
Makefile          Native development commands
```

## Contributing

Create a feature branch:

```sh
git switch main
git pull
git switch -c feat/feature-name
```

Use Conventional Commits:

```text
feat: implement user registration
fix: reject illegal moves
docs: update installation instructions
```

Push your branch and open a pull request on GitHub. Do not push directly to main.

Do not commit virtual environments, credentials, local databases or generated files.

Report blockers early.
