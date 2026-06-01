# Inventory Management System

A full-stack Inventory Management application built using **React**, **FastAPI**, **PostgreSQL**, and **Docker**.

## Features

* Product inventory management
* REST API built with FastAPI
* PostgreSQL database integration
* React frontend
* Dockerized deployment
* Swagger API documentation
* Cloud deployment using Render

---

## Tech Stack

### Frontend

* React
* React Scripts

### Backend

* FastAPI
* SQLAlchemy
* Pydantic
* Uvicorn

### Database

* PostgreSQL

### DevOps

* Docker
* Docker Compose
* Render

---

## Live Demo

### Frontend

https://shopify-xi-three.vercel.app/

### Backend API Documentation

https://shopify-fmyv.onrender.com/docs

### Source Code

https://github.com/Kunal-Singh18/SHOPIFY

### Docker Image

https://hub.docker.com/r/lesner/shopify-backend

Pull Image:

```bash
docker pull lesner/shopify-backend:latest
```

---

## Project Structure

```text
Project-comp
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── app
│   ├── requirements.txt
│   └── Dockerfile
│
└── docker-compose.yml
```

---

## Local Development

### Backend

```bash
cd backend

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs on:

```text
http://localhost:8000
```

Swagger Docs:

```text
http://localhost:8000/docs
```

---

### Frontend

```bash
cd frontend

npm install

npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

## Docker Deployment

### Run Complete Application

```bash
docker compose up --build
```

This starts:

* PostgreSQL Database
* FastAPI Backend
* React Frontend

Services:

| Service      | URL                        |
| ------------ | -------------------------- |
| Frontend     | http://localhost:3000      |
| Backend      | http://localhost:8000      |
| Swagger Docs | http://localhost:8000/docs |
| PostgreSQL   | localhost:5432             |

---

## Backend Docker Image

Build locally:

```bash
docker build -t lesner/shopify-backend:latest .
```

Run with PostgreSQL:

```bash
docker run \
-e DATABASE_URL="<postgres_connection_string>" \
-p 8000:8000 \
lesner/shopify-backend:latest
```

---

## API Documentation

FastAPI automatically generates Swagger documentation:

```text
https://shopify-fmyv.onrender.com/docs
```

---

## Deployment

### Backend

* Render Web Service
* FastAPI
* PostgreSQL

### Frontend

* Render Static Site / Vercel

---

## Future Improvements

* JWT Authentication
* User Management
* Role Based Access Control
* Inventory Analytics Dashboard
* CI/CD Pipeline
* Kubernetes Deployment

---

## Author

Kunal Singh

GitHub:
https://github.com/Kunal-Singh18
