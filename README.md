# On-Boarding Application

This repository contains a React + Vite application that has been adapted into a user onboarding and guided workflow UI. The focus of the project is to provide a structured, step-based onboarding experience with clear architecture and reusable components.

## Key Architecture Goals

- Guided single-page onboarding experience
- Decomposed workflows into reusable step components
- Controlled user inputs and progression logic
- Route-based navigation between steps using `react-router-dom`
- Asynchronous action handling and feedback
- Optimized rendering and accessibility across steps

## Running the Project

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser to `http://localhost:5173/` to begin the onboarding flow.

## Structure

- `src/components/Onboarding` – contains `Workflow.jsx`, `StepTemplate.jsx`, and step components
- `src/main.jsx` – application entrypoint, sets up router and renders workflow
- `src/App.jsx` – simple placeholder for legacy template
- `src/App.css` – styles including step layout

Feel free to extend the workflow by adding new steps or refining the progression logic.

---

*(Original Vite template information is omitted.)*