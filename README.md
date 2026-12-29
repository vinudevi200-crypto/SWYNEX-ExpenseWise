# SWYNEX-ExpenseWise – Personal Expense Tracking System

ExpenseWise helps people record daily spending and see where their money goes. It is a full-stack web app built during the SWYNEX Full Stack Developer Internship.

**Live demo:** https://YOUR-SITE.netlify.app
*(The API runs on free hosting. The first load after a quiet period can take about a minute, and the data resets when the server restarts. Sample expenses are added automatically.)*

## Screenshots

| Home | Edit an expense |
|---|---|
| ![Home](docs/home.png) | ![Edit](docs/edit.png) |

| Validation error | Server error message |
|---|---|
| ![Validation](docs/validation.png) | ![Error](docs/error.png) |

## Features
- Add, edit and delete expenses
- Five categories: Food, Travel, Bills, Shopping, Other
- Filter the list by category
- Total spent, number of expenses and biggest category at a glance
- Month-by-month summary with category totals
- Loading state while data is fetched
- Clear error messages for invalid input and for server problems
- Input validation on the server (title, amount, category, date)

## Tech Stack
- Frontend: HTML, CSS, JavaScript (hosted on Netlify)
- Backend: Node.js, Express (hosted on Render)
- Database: SQLite

## How it works
```mermaid
flowchart LR
  U[User] --> F[Frontend on Netlify] -->|REST API| B[Express API on Render] --> D[(SQLite)]
```

## API Routes
| Method | Route | Purpose |
|---|---|---|
| GET | /api/expenses | List all expenses |
| GET | /api/expenses/summary | Totals by month and category |
| GET | /api/expenses/:id | Get one expense |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

Example request body:
```json
{"title": "Lunch", "amount": 80, "category": "Food", "date": "2026-12-15"}
```

## Run locally
You need Node.js 22.13 or newer.
```
git clone https://github.com/vinudevi200-crypto/SWYNEX-ExpenseWise.git
cd SWYNEX-ExpenseWise/backend
npm install
npm start
```
Open http://localhost:3000 in your browser. The backend also serves the frontend, so nothing else is needed.

## Folder Structure
```
backend/    Express API and SQLite database
frontend/   Web page
docs/       Screenshots
```

## Internship Tasks
- Task 1: Architecture and starter repository
- Task 2: Backend API and database
- Task 3: Frontend integration
- Task 4: Final application, README and deployment

## Future Improvements
- User registration and login, so each person sees only their own expenses
- A persistent database for the hosted version
