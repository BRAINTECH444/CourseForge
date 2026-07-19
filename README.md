# Course Platform

A full-stack course-selling platform (à la Physics Wallah / Allen), built as a portfolio project.

Admins can create, update, and delete courses and see revenue/enrollment stats. Students can browse
courses, buy them (mock payment gateway, wired to be swapped for Razorpay/Stripe), and view what
they've purchased in a personal dashboard.

## Stack
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT + bcrypt, Zod
- **Frontend**: React 18, Vite, Tailwind CSS, Recoil, React Router, Axios

## Repo Layout
```
backend/     # Express API -- see backend/README.md
frontend/    # React client -- see frontend/README.md
```

## Running locally

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI, JWT_ADMIN_SECRET, JWT_USER_SECRET
npm run dev             # http://localhost:3000
```

**2. Frontend** (in a second terminal)
```bash
cd frontend
npm install
cp .env.example .env    # VITE_API_URL=http://localhost:3000/api/v1
npm run dev              # http://localhost:5173
```

Open `http://localhost:5173`. Sign up as a student at `/signup`, or as an admin at `/admin/signup`,
then log in and create a course from the Admin Panel to see it appear on the homepage.

## Architecture

```
backend/src/
├── config/       env validation + DB connection
├── models/       Admin, User, Course, Purchase (Mongoose schemas)
├── services/      business logic -- no Express req/res here, fully unit-testable
├── validators/     Zod request schemas
├── middlewares/    admin/user JWT guards + centralized error handler
├── controllers/    thin HTTP layer, delegates to services
├── routes/         Express routers
├── app.js          Express app (no DB connection -- can be required/tested in isolation)
└── server.js        entrypoint

frontend/src/
├── api/axios.js    configured Axios instance
├── recoil/atoms/    userAuthState, adminAuthState, coursesState
├── hooks/useAuth.js  login/signup/logout for both roles
├── components/      Navbar, Footer, Button, Input, CourseCard, CourseList
├── routes/          ProtectedRoute, AdminRoute
└── pages/            one file per route
```

Full reasoning behind each of these decisions -- the service layer split, the gateway-agnostic
payment abstraction, separate admin/user JWT secrets, etc. -- is in `backend/README.md` and
`frontend/README.md`.

## Security notes
- Passwords are hashed with bcrypt; raw passwords are never stored or logged.
- Admin and student tokens are signed with different secrets, so one can never be replayed as the other.
- All secrets live in `.env` (gitignored) -- never commit real values from `.env.example`.
