# Course Platform — Backend

A layered Express + MongoDB API for a course-selling platform: `routes -> controllers -> services -> models`,
with validation and error handling kept in their own layers so each piece is testable in isolation.

## Tech Stack
- Node.js, Express.js
- MongoDB with Mongoose
- JWT (separate secrets for Admin and User tokens) + bcrypt for password hashing
- Zod for request validation
- A gateway-agnostic mock payment service, ready to be swapped for Razorpay/Stripe

## Folder Structure
```
src/
├── config/       # env validation + DB connection
├── models/       # Mongoose schemas: Admin, User, Course, Purchase
├── services/     # business logic (auth, course, payment) -- no req/res here
├── validators/    # Zod schemas
├── middlewares/   # admin/user auth guards + centralized error handler
├── controllers/   # thin HTTP layer calling into services
├── routes/        # Express routers
├── app.js         # Express app + middleware wiring (no DB connection -- testable in isolation)
└── server.js      # entrypoint: connects DB, then starts listening
```

## Setup
```bash
npm install
cp .env.example .env   # then fill in real values -- see below
npm run dev             # nodemon, restarts on file changes
# or
npm start
```

### Environment variables (`.env`)
| Variable | Description |
|---|---|
| `PORT` | Port the API listens on (default 3000) |
| `MONGO_URI` | Your MongoDB Atlas (or local) connection string |
| `JWT_ADMIN_SECRET` | Long random string used to sign admin tokens |
| `JWT_USER_SECRET` | Long random string used to sign user tokens -- must differ from the admin secret |
| `CLIENT_URL` | Frontend origin, used for CORS (default `http://localhost:5173`) |

**Never commit `.env`.** Generate secrets with something like:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## API Overview (base path `/api/v1`)

**Admin** -- `/admin`
- `POST /signup`, `POST /signin`
- `POST /course`, `PUT /course`, `DELETE /course` (auth required)
- `GET /courses` -- admin's own courses (auth required)
- `GET /dashboard` -- total courses, enrollments, revenue (auth required)

**User** -- `/user`
- `POST /signup`, `POST /signin`
- `GET /profile`, `GET /purchased-courses` (auth required)

**Course** -- `/course`
- `GET /preview` -- all courses (public)
- `GET /:id` -- single course with lectures (public)

**Payment** -- `/payment` (auth required)
- `POST /initiate` -- creates a (mock) payment order for a course
- `POST /confirm` -- marks the purchase completed after "payment"

Both admin and user routes require the raw JWT in the `Authorization` header (no `Bearer ` prefix,
matching how the tokens are signed and verified here).

## Design notes (for interview discussion)
- **Service layer**: controllers stay thin; all business logic lives in `services/`, decoupled from
  Express so it's unit-testable and reusable outside HTTP.
- **`payment.service.js`**: isolates all payment logic behind one interface. Swapping in a real
  Razorpay/Stripe integration later means changing this one file -- nothing in controllers or routes changes.
- **`asyncHandler`**: wraps every async route handler so rejected promises are forwarded to the central
  `error.middleware.js` instead of needing a `try/catch` in every controller.
- **Separate Admin/User JWT secrets**: an admin token can never be replayed as a valid user token and vice versa.
- **Unique compound index** on `Purchase` (`userId + courseId`): prevents duplicate purchase records at the
  database layer, not just in application logic.
