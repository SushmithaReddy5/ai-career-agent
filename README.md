<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/f7f54652-d678-4aa5-97c3-13cb850db258

## Run Locally

### Frontend (React + Vite)

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`
3. Open the Vite URL shown in terminal (for example `http://localhost:3000` or `http://localhost:3001`)

### Backend (Spring Boot)

**Prerequisites:** Java 17+, Maven

1. Open terminal in `backend/`
2. Run: `mvn spring-boot:run`
3. Backend starts on `http://localhost:8080`

### Full-stack usage

- React can call `http://localhost:8080/api/users/signup` and `/api/users/login`.
- Use `application.properties` in `backend/src/main/resources/application.properties` to configure DB and port.

## Why node_modules has many files

`node_modules/` contains installed JS dependencies for frontend (Vite, React, packages). It is auto-generated and should not be edited manually.

If you want a clean repository history, do not commit `node_modules`; keep it in `.gitignore`.

## Files now in this repository

- Frontend: `index.html`, `App.tsx`, `pages/`, `services/`, etc.
- Backend: `backend/pom.xml`, `backend/src/main/java/...`, `backend/src/main/resources/application.properties`

## Features Added

- Login/Signup with localStorage (no backend required)
- Resume upload + analysis and text-based scoring
- Quiz builder with unique questions and answer feedback
- Interview question flow with correct/wrong feedback and next question
- Job board with sample roles and study resource links

## Notes

- If a feature requires an API, it now works with local fallback offline logic.
- Use the `My Progress` to see progress information.
