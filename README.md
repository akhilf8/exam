# Nexgile FactoryIQ

Nexgile FactoryIQ is a manufacturing operations portal with a React/Vite dashboard, FastAPI REST API, and SQLite persistence. Seed records are inserted automatically when the backend starts for the first time, so every dashboard view renders immediately.

## Requirements

- Node.js 20.19+ or 22.12+
- Python 3.10+

## Run the backend

From the project root, create and activate a virtual environment, install dependencies, and start FastAPI:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
python -m uvicorn backend.main:app --reload --port 8000
```

The API is available at `http://localhost:8000`; interactive API docs are at `http://localhost:8000/docs`. SQLite data is stored in `backend/factoryiq.db` and seeded on first startup.

## Run the frontend

In a second terminal from the project root:

```powershell
npm install
npm run dev
```

Open the Vite URL printed in the terminal, typically `http://localhost:5173`.

## Features

- Internal and customer views with customer-scoped dashboard queries.
- Program health, milestone progress, and work-order detail drill-down.
- WIP, first-pass yield, rework, defect Pareto, and a weekly SPC-style yield chart.
- NCR/CAPA issue register and issue creation form.
- Searchable supply-chain and RMA/warranty tracking tabs with status filters.
- CSV export for program, supply, and after-sales views.

The role switcher is a presentation and customer-filtering control for this demo; it is not an authentication or authorization boundary. Add identity, server-side authorization, and tenant-level access controls before using real customer data.
