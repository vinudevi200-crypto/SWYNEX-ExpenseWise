# ExpenseWise Backend (Task 2)

REST API with a SQLite database and input validation. Needs Node.js 22.13 or newer.

## Run
    npm install
    npm start

## Routes
| Method | Route | Purpose |
|---|---|---|
| GET | /api/expenses | List expenses |
| GET | /api/expenses/summary | Totals by month and category |
| GET | /api/expenses/:id | Get one expense |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Sample body
    {"title": "Lunch", "amount": 80, "category": "Food", "date": "2026-12-15"}

## Note
The Task 1 plan listed MongoDB. SQLite is used instead because it needs no separate setup. User login is not built yet.
