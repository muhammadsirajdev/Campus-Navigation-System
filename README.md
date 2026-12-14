# Smart Campus Services – React Client (Assignment 4)

A dynamic React client that consumes the Smart Campus REST API. The backend is not rebuilt: `backend/` is the Assignment 3 REST API reused as is.

```
frontend/  React Client (http://localhost:5173)
        ↓  HTTP / REST (JWT in Authorization header)
backend/   Assignment 3 REST API (http://localhost:5000/api)
        ↓
MongoDB
```

## Setup

Requirements: Node.js 20.6 or later, and MongoDB running locally.

1. Start the REST API:

```bash
cd backend
cp .env.example .env   # first time only, then edit the values
npm install
npm start        # http://localhost:5000
```

2. Start the React client (in a second terminal):

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

The client runs on port 5173 because that is the origin allowed by the API's `CORS_ORIGIN` in `backend/.env`.

Admin login: **admin@campus.edu / admin123**. Students create their own account on the **Register** page (`/register`); it always creates a Student.

`npm run seed` (in `backend/`) resets the database: it deletes all data and creates only the admin account and the categories.

## Features

| Student | Administrator |
|---|---|
| Register (`/register`) | |
| Login | Login |
| View own requests (`/student`) | View all requests (`/admin`) |
| Submit a request (`/student/new`) | Filter by category and by status |
| View request details (`/requests/:id`) | Update status (next workflow step) |
| Track status (workflow progress bar) | Assign requests to a service role |
| | View basic statistics (by status, unresolved by category) |

## Project structure

```
backend/                         Assignment 3 REST API (Express, MongoDB, JWT)
frontend/src/
  main.jsx                       BrowserRouter + AuthProvider
  App.jsx                        header, logout and routes
  api.js                         REST calls with fetch; adds the JWT; logs out on 401
  AuthContext.jsx                logged-in user, login/logout (Context + useState)
  constants.js                   statuses, workflow, priorities, helpers
  components/
    ProtectedRoute.jsx           logged-in / role check for routes
    StatusBadge.jsx              status label
    Message.jsx                  success / error box
  pages/
    Login.jsx                    login form
    Register.jsx                 student registration form
    StudentDashboard.jsx         My Requests + New Request button
    NewRequest.jsx               form to submit a request
    RequestDetail.jsx            request details and status tracking
    AdminDashboard.jsx           statistics, filters, assign / update status
```

## React concepts used

- **JSX & Components** – function components for every page plus reusable `StatusBadge`, `Message`, `ProtectedRoute`
- **Props / State** – data passed through props; `useState` for form fields, lists and filters
- **Hooks** – `useState`, `useEffect` (loading data), `useContext` (auth), `useParams` / `useNavigate` (routing)
- **Forms** – controlled inputs for login and new request; filter dropdowns
- **Routing** – React Router routes, protected by role
- **REST API calls** – `fetch` with the JWT in the `Authorization` header
