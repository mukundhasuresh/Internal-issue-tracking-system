# Internal Issue Tracking System

---

## Project Overview

The **Internal Issue Tracking System** is a full-stack web application that allows employees to raise internal issues and administrators to manage their lifecycle.

The system strictly enforces a **critical business rule**:

> ⚠ Issue status must follow this order only:  
> **OPEN → IN_PROGRESS → RESOLVED**

Skipping steps or reverting to previous states is **not allowed**.  
This rule is enforced at the **backend level** using real database state and role-based authorization.

---

## Features

### Authentication & Authorization
- Employee registration and login
- Admin login
- JWT-based authentication
- Password hashing using bcrypt
- Role-based access control (EMPLOYEE / ADMIN)
- Protected backend APIs and frontend routes

---

### EMPLOYEE Capabilities
- Register and login
- Raise new issues
- View only their own issues
- Track issue status in real time
- Cannot update or modify issue status

---

### ADMIN Capabilities
- Login
- View all reported issues
- Update issue status
- Enforce strict issue lifecycle rules
- Prevent invalid status transitions

---

## Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- Plain CSS (no Tailwind)
- Neon hover effects and responsive UI

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv

### Tools
- Git & GitHub
- Postman (API testing)
- MongoDB Compass

---

## Database Schema (MongoDB)

### users
| Field | Type | Description |
|------|------|------------|
| _id | ObjectId | Primary key |
| name | String | Employee/Admin name |
| email | String | Unique email |
| password | String | Hashed password |
| role | String | EMPLOYEE / ADMIN |

---

### issues
| Field | Type | Description |
|------|------|------------|
| _id | ObjectId | Primary key |
| title | String | Issue title |
| description | String | Issue details |
| status | String | OPEN / IN_PROGRESS / RESOLVED |
| createdBy | ObjectId | Reference to users |
| createdAt | Date | Issue creation time |

---

## API Endpoints

### Authentication
| Method | Endpoint | Access |
|------|--------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |

---

### Issues
| Method | Endpoint | Access |
|------|--------|--------|
| POST | /api/issues | EMPLOYEE |
| GET | /api/issues/my | EMPLOYEE |
| GET | /api/issues | ADMIN |
| PATCH | /api/issues/:id/status | ADMIN |

---

## Business Rule Enforcement

- Before updating issue status, the backend checks:
  - Current issue status in the database
- Allowed transitions:
  - OPEN → IN_PROGRESS
  - IN_PROGRESS → RESOLVED
- Any invalid transition:
  - Is rejected with an error response
- This ensures:
  - No skipped states
  - No status rollback
  - Real database state is always respected

---

## Frontend Pages

- `/` → Login
- `/register` → Employee Registration
- `/employee` → Employee Dashboard
- `/admin` → Admin Dashboard

### UI Highlights
- Centered authentication pages
- Neon hover effects on buttons
- Card-based dashboards
- Role-based navigation and access
- Responsive layout without UI frameworks

---

## Environment Variables

### Backend (`.env`)
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/issue_tracker
JWT_SECRET=your_jwt_secret
```
## Testing Summary

- Employee registration and login tested
- Issue creation and listing tested
- Admin status updates tested
- Invalid status transitions blocked
- JWT and role protection verified
- Database persistence verified using MongoDB Compass

---

## Developed By Mukundha Suresh
