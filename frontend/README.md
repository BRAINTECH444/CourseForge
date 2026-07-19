# Course Platform — Frontend

React 18 + Vite + Tailwind CSS + Recoil client for the course-selling platform.

## Tech Stack
- React 18, React Router v6
- Recoil for global auth/course state
- Tailwind CSS (custom teal/amber palette, Space Grotesk + Inter type pairing)
- Axios for API calls

## Folder Structure
```
src/
├── api/axios.js         # configured Axios instance (base URL from env)
├── recoil/atoms/         # userAtom, adminAtom, courseAtom
├── hooks/useAuth.js       # useUserAuth() / useAdminAuth() -- login, signup, logout
├── components/
│   ├── common/           # Navbar, Footer, Button, Input
│   └── course/           # CourseCard, CourseList
├── routes/               # ProtectedRoute (student), AdminRoute (admin)
├── pages/                # one file per route
├── App.jsx               # route table
└── main.jsx              # RecoilRoot + BrowserRouter + app mount
```

## Setup
```bash
npm install
cp .env.example .env    # point VITE_API_URL at your running backend
npm run dev              # http://localhost:5173
```

## Design notes (for interview discussion)
- **Separate `userAuthState` / `adminAuthState` atoms**: a student and an admin can be logged in
  simultaneously in the same browser without their sessions clashing, mirroring the backend's
  separate JWT secrets.
- **`ProtectedRoute` / `AdminRoute`**: client-side role gating that mirrors the backend's
  `userMiddleware` / `adminMiddleware` -- but the backend is still the real authority; these just
  avoid flashing protected UI before a redirect.
- **Known trade-off**: JWTs are stored in `localStorage` for simplicity, matching the auth pattern
  common in course projects like this. A hardened production app would prefer an httpOnly cookie
  to reduce exposure to XSS -- worth mentioning if asked in an interview.
- **Mock payment flow**: `CourseDetail.jsx` calls `/payment/initiate` then immediately
  `/payment/confirm`. A real integration would open the Razorpay/Stripe checkout widget between
  those two calls and let the gateway's callback trigger the confirm step.
