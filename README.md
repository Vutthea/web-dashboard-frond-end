# Ninja Digital Marketing Admin Dashboard

React Vite-based admin panel for managing customers, payments, and services.

## Features

- Customer management (create/edit/view)
- Payment tracking and invoicing
- Service catalog management
- Responsive layout with Fuse React UI
- JWT authentication

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Fuse React (Material UI-based template)
- Axios (API client)
- React Router 7
- Vitest (testing)

## Setup

1. Install dependencies:

  ```bash
  npm install
  ```

2. Configure environment:

  ```bash
  cp .env.local.example .env.local
  ```

3. Run dev server:

  ```bash
  npm run dev
  ```

## Deployment

Staging deploys automatically on `main` branch push via GitHub Actions.

## Environment Variables

| Variable | Description | Example |
| -------- | ------- | ------ |
| `VITE_API_URL`| Backend API base URL | `http://localhost:3001/api` |
