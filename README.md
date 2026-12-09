# pwichess

A web-based multiplayer chess platform developed as a university team project.

## Technology stack

- **Backend:** Python, FastAPI, Uvicorn
- **Chess logic:** python-chess
- **Frontend:** HTML, CSS, JavaScript
- **Client-side chess logic:** chess.js
- **Communication:** REST API, WebSockets
- **Database:** SQLite

## Development requirements

- Linux, macOS or Windows with WSL2
- Python 3.14
- Git
- GNU Make

Native Windows development is not officially supported.

## Getting started

Clone the repository and enter the project directory.

Create the virtual environment and install dependencies:

```sh
make setup
```

Start the development server:

```sh
make run
```

The application is available at:

- Server: http://localhost:8000
- API documentation: http://localhost:8000/docs

All commands should be executed from the repository root.

## Project structure

```text
pwichess/
├── backend/          # Backend application
├── frontend/         # Client-side application
├── tests/            # Automated tests
├── requirements.txt  # Python dependencies
├── Makefile          # Development commands
└── README.md
```

## Dependency management

Python dependencies are installed in the local `.venv` virtual environment. Manual activation is not required when using Make.

After installing a new dependency, update `requirements.txt`:

```sh
.venv/bin/python -m pip freeze > requirements.txt
```

Commit the updated dependency file alongside the relevant changes.

Do not commit virtual environments, generated files, local databases or credentials.

## Architecture

The backend is authoritative for game state, move validation, clocks and game results. The frontend is responsible for rendering the board, handling user input and communicating with the server.

REST endpoints handle standard requests, while WebSockets will be used for real-time gameplay.

## Contributing

- Create a separate branch for each feature.
- Use descriptive commit messages.
- Submit changes through pull requests.
- Do not push untested changes directly to `main`.
- Discuss changes to shared interfaces before implementing them.

## Project goals

### mvp:
- [ ] Interactive chessboard
- [ ] Legal move validation
- [ ] Real-time multiplayer via lobby code
- [ ] Game clocks
### if enough time is left:
- [ ] Matchmaking
- [ ] Player ratings
- [ ] Persistent game history
- [ ] User authentication
