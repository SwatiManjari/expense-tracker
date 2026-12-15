# Expense Tracker

A personal expense tracking application built with React and Vite. The application allows users to record expenses, manage transactions, and view spending summaries through a dashboard.

The project also includes Docker-based production and development environments.

## Tech Stack

- React
- JavaScript (ES6+)
- Vite
- CSS
- Docker
- Docker Compose
- Nginx

## Features

- Add expenses with title, amount, category, and date.
- Display all recorded expenses.
- Edit existing expenses.
- Delete individual expenses.
- Search expenses by title.
- Filter expenses by category.
- Calculate total expenditure.
- Track the number of transactions.
- Identify the highest individual expense.
- Calculate current monthly expenditure.
- Persist expense data using Local Storage.
- Dynamically update summary cards.
- Responsive dashboard layout.

## UI Design

The application uses a modern colour palette consisting of:

- Electric Blue
- Lavender
- Lime Green
- Soft Lavender Background

## Concepts Practised

- React Functional Components
- useState and useEffect Hooks
- Controlled Components
- Props and Callback Functions
- Lifting State Up
- Conditional Rendering
- Array Methods:
  - map()
  - filter()
  - reduce()
- Event Handling
- Form Validation
- Local Storage
- Responsive CSS
- Docker Images and Containers
- Multi-stage Docker Builds
- Docker Compose
- Container Port Mapping
- Volume Mounting Concepts
- Nginx for Production Deployment

## Project Structure

```text
expense-tracker/
│
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── ExpenseForm.jsx
│   │   ├── ExpenseList.jsx
│   │   └── SummaryCards.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── Dockerfile
├── Dockerfile.dev
├── .dockerignore
├── compose.yaml
├── compose.dev.yaml
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

### Run Locally

Clone the repository:

```bash
git clone https://github.com/SwatiManjari/expense-tracker.git
```

Navigate into the project:

```bash
cd expense-tracker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Docker Setup

Docker and Docker Compose must be installed.

### Production Environment

Build and start the production container:

```bash
docker compose up -d --build
```

Access the application:

```text
http://localhost:8080
```

The production environment uses a multi-stage Docker build:

1. Node.js builds the React application.
2. Nginx serves the generated production files.

Stop the production environment:

```bash
docker compose down
```

### Development Environment

Build and start the development container:

```bash
docker compose -f compose.dev.yaml up -d --build
```

Access the application:

```text
http://localhost:5173
```

The development environment uses Node.js and the Vite development server.

Stop the development environment:

```bash
docker compose -f compose.dev.yaml down
```

## Useful Docker Commands

Check running containers:

```bash
docker ps
```

View container logs:

```bash
docker logs expense-tracker-app
```

List available images:

```bash
docker images
```

Stop and remove containers:

```bash
docker compose down
```

## Status

Completed
