# Ninja Digital Marketing Admin Dashboard

React Vite-based admin panel for managing customers, payments, and services.

## Features

- Rule based access control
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
  cp .env.example .env.development
  ```

3. Run dev server:

  ```bash
  npm run dev
  ```

## Deployment

### Git Branching Strategy

- `develop` branch → deploys to staging environment
- `main` branch → deploys to production environment
- `feature/*` branches → for new features
- `hotfix/*` branches → for urgent fixes

### Deployment Process

1. **Staging**: Automatically deploys when code is merged to `develop`
2. **Production**: Automatically deploys when code is merged to `main`
3. **Hotfixes**: Can be deployed to either environment using the workflow dispatch

### Release Tags

Tags are automatically created for production releases based on the version in package.json.

## Environment Variables

| Variable | Description | Example |
| -------- | ------- | ------ |
| `VITE_API_URL`| Backend API base URL | `http://localhost:3001/api` |
