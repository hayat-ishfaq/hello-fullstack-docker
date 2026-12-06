# Angular + Flask Full-Stack Docker Application

A small full-stack application with an Angular frontend and a Flask REST API. Docker Compose builds and runs both services together.

## Requirements

- Docker Desktop (or Docker Engine) with the Docker Compose plugin

The containers use Node.js 26 for Angular and Python 3.11 for Flask, so a separate local Node.js or Python installation is not needed to run the Compose setup.

## Run with Docker Compose

From the project root, run:

```bash
docker compose up --build
```

Open the frontend at [http://localhost:4200](http://localhost:4200). Select **Connect to Flask Backend** to request a response from the API.

To stop the services, press `Ctrl+C`, then run:

```bash
docker compose down
```

## Services and API

| Service | Address | Purpose |
| --- | --- | --- |
| Angular frontend | `http://localhost:4200` | Web interface |
| Flask backend | `http://localhost:5000` | REST API |

API endpoints:

- `GET /` — basic backend welcome response
- `GET /api/hello` — JSON response used by the Angular frontend

The frontend makes its API request to `http://localhost:5000/api/hello`. Flask allows requests from the frontend origin, `http://localhost:4200`.

## Project structure

```text
.
├── backend/
│   ├── app.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
├── .github/
│   └── workflows/
│       └── docker-build.yml
└── compose.yaml
```

## GitHub Actions

The workflow in `.github/workflows/docker-build.yml` runs for pushes to `main` and pull requests targeting `main`. It builds the Docker Compose services; it does not currently run automated tests or publish images to a container registry.

## Development

The frontend Angular scripts are available from the `frontend/` directory:

```bash
npm ci
npm start
npm run build
npm test
```

The frontend development server runs at `http://localhost:4200`. To run Flask directly, install `backend/requirements.txt` in a Python environment and start `backend/app.py`; the API listens on port `5000`.
