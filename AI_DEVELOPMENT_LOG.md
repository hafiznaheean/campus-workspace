# AI-Assisted Development Log

**Project:** Campus Workspace (CSE-2340, Mini Project 5-6)
**AI tool used:** Claude (Anthropic)
**GitHub:** https://github.com/hafiznaheean/campus-workspace
**Live site:** https://campus-workspace-hafiz.web.app/

## 1. Task Understanding

The task was to extend my earlier Secure Login Portal and Notes project into a "Campus Workspace": a React single-page application where students sign in with an institutional `@ac.bd` email and keep personal notes.

- **MP5 (front end):** Vite + React, React Router with `/`, `/login`, `/register`, `/dashboard`, `/notes` and a not-found route, a shared layout, reusable components using props and state, at least three ShadCN/ui components, a responsive interface and a deployed site.
- **MP6 (back end):** Firebase Authentication (email/password, `@ac.bd` only, email verification, optional Google sign-in), persistent auth state, protected routes, sign-out, a single Firestore collection named `notes` (title, content, userId, createdAt) limited to each user's own data, published Firestore Security Rules, Firebase config kept in environment variables, and testing on the live site.
- **Submission:** GitHub URL, live URL, source ZIP without `node_modules` and the real `.env`, README.md, and this log.

## 2. AI Assistance Used

I used Claude as a step-by-step assistant in two ways:

- **Development help:** guidance while building the React pages and components, the Firebase authentication flow, and the Firestore notes CRUD and security rules.
- **Release help:** Claude guided me through Windows Command Prompt steps for Git, GitHub, Firebase Hosting deployment, the README and this log. I ran each command myself and pasted the output back so the next step was based on what really happened.

I reviewed the output instead of accepting it blindly: for example, I checked `git status` before committing so that `.env` was never staged, and I checked `firebase.json` before deploying.

## 3. Implementation Decisions

- **Stack:** Vite + React 19, react-router-dom 7, Tailwind 4, ShadCN/ui (Button, Card, Input, Label, Alert and a hand-made Textarea), Firebase 12.
- **Private routes:** a `ProtectedRoute` wrapper sends signed-out or unverified users to `/login`. Auth state is tracked with Firebase's listener, so refreshing does not sign out a valid user.
- **Domain and verification checks:** the `@ac.bd` check is applied in the interface and again in the Firestore rules, along with `email_verified`.
- **Data model:** one `notes` collection. Each note stores `title`, `content`, `userId` and `createdAt`, and the rules only let the owner read, update or delete it. The rules also restrict the allowed fields and their types.
- **Secrets:** Firebase config lives in `.env` (`VITE_FIREBASE_*` variables). `.env` is in `.gitignore`, and only `.env.example` with placeholders is committed.
- **Hosting:** I chose Firebase Hosting because I already had the Firebase project. It is configured as a single-page app (all paths rewrite to `/index.html`), so `/login` and `/notes` do not return 404 on refresh. I also made sure the deployed domain is in Firebase Authentication's authorized domains.

## 4. Testing Performed

I tested the deployed site at https://campus-workspace-hafiz.web.app/ in a private browser window:

1. Visiting `/notes` directly while signed out redirected to `/login`.
2. Registration with an `@ac.bd` email sent a verification email, and I verified it.
3. Login worked after verification.
4. Refreshing the page kept me signed in.
5. Note creation, editing and deletion all worked and persisted after refresh.
6. Sign-out worked, and `/notes` redirected to `/login` again.

I had also tested the same features locally with `npm run dev`, including the mobile layout. I also confirmed on GitHub that `.env` is not in the repository.

## 5. Error Investigated and Fixed

**Problem:** Before my first commit I ran `git status` and found two unexpected untracked files in the project root, named `signOut(auth)` and `{`. They are not part of the project.

**Investigation:** File names like these look like code, not files. The most likely cause was code being pasted into Command Prompt instead of an editor, so cmd treated it as commands and created files. I checked that they were not referenced by the project and that `.env` was not in the list.

**Fix:** I deleted both files with `del "signOut(auth)"` and `del "{"`, then ran `git status --short` to confirm they were gone and that `.env` was still ignored. Only then did I run `git add .` and make the first commit.

**Lesson:** Always read `git status` before the first commit. It caught junk files, and it is also how I confirmed my secrets were not about to be published.

## 6. Personal Reflection

This project showed me how the pieces of a real web application fit together: routing, authentication, a database and deployment. The most important lesson was that security has to exist in more than one place. Hiding a page in the interface is not enough, so the Firestore rules enforce the verified `@ac.bd` email and note ownership on the server side too. I also learned how environment variables keep secrets out of Git, and why a single-page app needs a rewrite rule on its host. AI saved time, but I still had to read the output, run each command, and check each result myself. I am responsible for understanding and explaining every part of the submitted code.
