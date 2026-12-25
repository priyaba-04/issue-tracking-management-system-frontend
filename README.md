# Issue Tracking Management System – Frontend

A web-based Issue Tracking Management System built using React. It provides an interface for users to manage and track issues through a connected Spring Boot backend.

## Project Overview

This project is the frontend application of an Issue Tracking Management System. It communicates with a REST API backend to support user authentication and issue management.

## Technologies Used

- React
- JavaScript
- Vite
- HTML5
- CSS3
- Axios
- React Router DOM
- Lucide React

## Features

- User registration and login
- JWT-based authentication
- Protected application routes
- Dashboard for viewing and managing issues
- Create, update, and delete issues
- API communication using Axios
- Role-based access support

## Project Structure

```text
issue-tracker-frontend/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   └── services/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Prerequisites

- Node.js
- npm
- Running Spring Boot backend
- MySQL database configured for the backend

## Installation and Setup

1. Clone this repository.

```bash
git clone https://github.com/priyaba-04/issue-tracking-management-system-frontend.git

2. Navigate to the project directory.

```bash
cd issue-tracker-frontend
```

3. Install dependencies.

```bash
npm install
```

4. Start the development server.

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## Backend Integration

This frontend connects to the Spring Boot REST API backend.

Backend Repository: https://github.com/priyaba-04/issue-tracking-management-system

Make sure the backend is running and the frontend API configuration points to the correct backend URL.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Production Build

Run:

```bash
npm run build
```

The production-ready files are generated in the `dist/` directory.

## Application Screenshots

### Login Page
![Login Page](screenshots/login.png)

### User Dashboard
![User Dashboard](screenshots/dashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)


## Author

Priya B A

B.E. – Artificial Intelligence and Data Science
