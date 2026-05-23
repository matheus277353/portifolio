# ✅ Task Manager API & Dashboard

[![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3.0+-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![JWT](https://img.shields.io/badge/JWT-JSON_Web_Token-000000?style=for-the-badge&logo=json-web-tokens&logoColor=white)](https://jwt.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> Full-stack REST API and interactive client dashboard for managing tasks. Featuring SQLite database connections, JWT user token authentication, priority metrics, and deadlines.

---

## ✨ Features

- **Full RESTful FastAPI Backend**: Async endpoint routers handling JSON requests.
- **Secure JWT Session Authentication**: Passwords hashed with secure `bcrypt` rounds, verified, and signed via custom `HS256` token keys.
- **Relational Database (SQLite)**: Formatted via SQLAlchemy ORM models establishing a cascade deleted one-to-many relationship between a user and their tasks.
- **Interactive UI Dashboard**: Beautiful glassmorphic Single Page App client (SPA) in modern dark-theme consuming API endpoints dynamically.
- **Filters and Status Trackers**: Sort decks instantly based on pending/completed conditions and priority indices (high, medium, low).
- **Interactive Task Modals**: Multi-purpose modal for seamlessly creating new entries or modifying existing payloads.
- **Auto-generated Swagger Docs**: Interactively test each api endpoint directly at `/docs` or `/redoc` pathways.

---

## 🗄️ Database ER Schema

```
  ┌───────────────┐              ┌────────────────┐
  │     USERS     │              │     TASKS      │
  ├───────────────┤              ├────────────────┤
  │ id (PK)       │1            *│ id (PK)        │
  │ username      ├─────────────►│ title          │
  │ email         │              │ description    │
  │ password_hash │              │ completed      │
  │ created_at    │              │ priority       │
  │ is_active     │              │ due_date       │
  └───────────────┘              │ owner_id (FK)  │
                                 └────────────────┘
```

---

## 🔌 API Endpoints Table

| Category | Method | Path | Description | Authentication |
| :--- | :---: | :--- | :--- | :---: |
| **Users** | `POST` | `/api/users/register` | Register a new user | None |
| **Users** | `POST` | `/api/users/login` | Login and obtain JWT | OAuth2 Form |
| **Users** | `GET` | `/api/users/me` | Retrieve profile of active session | `Bearer Token` |
| **Tasks** | `GET` | `/api/tasks` | Get all tasks belonging to active user | `Bearer Token` |
| **Tasks** | `POST` | `/api/tasks` | Create a new task | `Bearer Token` |
| **Tasks** | `GET` | `/api/tasks/{id}` | Get details of a single task | `Bearer Token` |
| **Tasks** | `PUT` | `/api/tasks/{id}` | Modify task attributes (edit/complete) | `Bearer Token` |
| **Tasks** | `DELETE`| `/api/tasks/{id}` | Remove a task permanently | `Bearer Token` |

---

## ⚡ Quick Start & Deployment

1. **Clone this repository**:
   ```bash
   git clone https://github.com/matheus277353/task-manager-api.git
   cd task-manager-api
   ```
2. **Set up virtual environment (highly recommended)**:
   ```bash
   python -m venv venv
   # Windows activation:
   venv\Scripts\activate
   # Linux/macOS activation:
   source venv/bin/activate
   ```
3. **Install python packages**:
   ```bash
   pip install -r requirements.txt
   ```
4. **Boot FastAPI server**:
   ```bash
   uvicorn app.main:app --reload
   ```
5. **Launch app**:
   Navigate to `http://localhost:8000` in your web browser. Access API Swagger docs at `http://localhost:8000/docs`.

---

## 🧠 Concepts Demonstrated

- **FastAPI Injection Dependencies**: Dynamic dependency validation using FastAPI's `Depends` method to inject clean sessions (`get_db`) or token payloads (`get_current_user`).
- **Data Validation & Enforcers**: Dynamic input protection via Pydantic model configurations (rejecting invalid email types, malformed dates, or incomplete objects).
- **Session Auth Practices**: Custom JWT signatures verifying expiration windows, hashing user passwords securely.
- **REST CRUD Standards**: Using correct HTTP statuses (`201 Created` for insertions, `204 No Content` for deletions) and standard JSON query filters.

---

## 📄 License

This project is licensed under the MIT License - see the `LICENSE` file for details.
