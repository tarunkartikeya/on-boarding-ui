# on-boarding-ui

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?logo=reactrouter&logoColor=white)

on-boarding-ui is a client-side multi-step user onboarding wizard with a mock admin dashboard built using React 19, React Router DOM 7, Vite 7, and plain CSS. Form state is shared via React Context (`OnboardingContext`) and persisted locally in browser `localStorage` with no backend API.

---

## Key Features

- **Route-Based Onboarding Flow:** Guided steps across `/`, `/roles`, `/step-1`, `/step-2`, `/step-3`, and `/success` using a shared `StepTemplate` layout.
- **Step 1 Validation:** Basic required-field and password-confirmation checks before advancing.
- **Context & Local Storage Persistence:** `OnboardingContext.jsx` tracks form inputs and saves submitted users under `localStorage['onboardingUsers']`.
- **Mock Admin Portal:** `/admin/login` and `/admin/dashboard` displaying stored records in a table with delete actions.

---

## Technology Stack

From `package.json`:

- React 19.2, React Router DOM 7.13, Vite 7.3 (`@vitejs/plugin-react-swc`), ESLint 9.39
- Plain CSS (`Global.css`, `Onboarding.css`)

---

## Architecture

```mermaid
flowchart LR
    Welcome["/ Welcome"] --> Roles["/roles"]
    Roles --> S1["/step-1 -> /step-2 -> /step-3"]
    S1 --> Success["/success"]
    Success --> LS[("localStorage['onboardingUsers']")]
    Admin["/admin/login -> /admin/dashboard"] --> LS
```

---

## Project Structure

```text
on-boarding-ui/
├── src/
│   ├── components/
│   │   ├── Onboarding/
│   │   │   ├── StepTemplate.jsx
│   │   │   └── pages/         # Welcome, RoleSelection, Step1-3, Success, AdminLogin, AdminDashboard
│   │   └── styles/            # Global.css, Onboarding.css
│   ├── contexts/OnboardingContext.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

*(Note: Corrections made relative to the previous README, which referenced non-existent `Workflow.jsx` and `src/App.css` files.)*

---

## Prerequisites

- **Node.js 18+** and `npm`

---

## Installation and Setup

```bash
git clone https://github.com/tarunkartikeya/on-boarding-ui.git
cd on-boarding-ui
npm install
npm run dev
```

### Build & Lint

```bash
npm run build
npm run lint
npm run preview
```

---

## Environment Variables

None required.

---

## Testing and Validation

- No automated tests are configured. Local `npm install` / `npm run build` were **not executed** during this audit.

---

## Known Security Issues and Limitations

1. **Plaintext passwords in `localStorage`:** `OnboardingContext.jsx` persists raw `password`, `confirmPassword`, and user profile fields directly into `localStorage`.
2. **Hardcoded admin credentials:** `AdminLogin.jsx` validates against hardcoded client-side credentials.
3. **Unguarded admin route:** `App.jsx` does not enforce `adminLoggedIn` before rendering `/admin/dashboard`, allowing direct navigation without logging in.
4. **No backend or schema validation:** Email/phone formats rely only on basic HTML attributes.

---

## Future Improvements

- Protect `/admin/dashboard` with a route guard (and ultimately real server-side authentication).
- Strip passwords before storing demo state in `localStorage` (or connect to a backend API with hashed passwords).
- Add Zod/React Hook Form validation and Vitest component tests.

---

## Contributors

- **Bhavana Tarun Bala Anjani Kartikeya** (`tarunkartikeya` / `klu-2500030890`) — sole contributor in git history (1 commit).

---

## License

No `LICENSE` file is currently present in this repository. All rights reserved by the author until a license is added.
