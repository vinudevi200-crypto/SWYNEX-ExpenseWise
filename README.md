# SWYNEX-ExpenseWise – Personal Expense Tracking System

## 1. Product Idea
People often lose track of where their money goes. This web app lets a user record daily expenses and see the total spent by category and month.

## 2. Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js with Express
- Database: MongoDB

## 3. Architecture
```mermaid
flowchart LR
  U[User] --> F[Frontend] -->|REST API| B[Express Backend] --> D[(MongoDB)]
```

## 4. Data Models
| Model | Fields |
|---|---|
| User | _id, name, email (unique), passwordHash, createdAt |
| Expense | _id, userId, title, amount, category, date, createdAt |

One user has many expenses. Categories: Food, Travel, Bills, Shopping, Other.

## 5. API Routes
| Method | Route | Purpose | Login needed |
|---|---|---|---|
| POST | /api/auth/register | Create account | No |
| POST | /api/auth/login | Log in, get token | No |
| GET | /api/expenses | View my expenses | Yes |
| POST | /api/expenses | Add an expense | Yes |
| PUT | /api/expenses/:id | Edit my expense | Yes |
| DELETE | /api/expenses/:id | Delete my expense | Yes |
| GET | /api/expenses/summary | Totals by category and month | Yes |

## 6. Frontend Screens
1. **Register / Login**
2. **Dashboard:** total spent and category summary
3. **Add / Edit Expense:** title, amount, category, date
4. **Expense List:** all expenses with edit and delete

## 7. Folder Structure
```
backend/    API server
frontend/   web pages
```

## 8. Plan
- Task 1: Architecture (this document)
- Task 2: Backend API and database
- Task 3: Frontend integration
- Task 4: Deployment
