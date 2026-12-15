# Campus Workspace

A lightweight online workspace for university students. Students register and sign in with an institutional `@ac.bd` email address, verify it, and keep personal notes in a private workspace.

Built for **CSE-2340 Software Development I**, International Islamic University Chittagong (Mini Project 5-6).

- **Live site:** https://campus-workspace-hafiz.web.app/
- **GitHub:** https://github.com/hafiznaheean/campus-workspace

## Features

- Landing page with sign-in and registration links
- Email/password registration and login, restricted to `@ac.bd` addresses (including subdomains such as `student@iiuc.ac.bd`)
- Email verification message sent at registration; unverified users cannot sign in
- Optional Google sign-in with the same domain and verified-email checks
- Persistent sign-in: refreshing the browser does not sign out a valid user
- Protected routes (`/dashboard`, `/notes`) that redirect unauthenticated users to `/login`
- Private dashboard with a welcome message and an overview of the user's notes
- My Notes page: add, view, edit and delete personal notes
- Navigation with the active page highlighted, the signed-in email and a sign-out button
- Responsive layout for mobile and desktop
- Firestore Security Rules enforcing authentication, verified email, `@ac.bd` domain and ownership

## Tech Stack

- Vite + React 19 (JavaScript, `.jsx`)
- react-router-dom 7
- Tailwind CSS 4
- ShadCN/ui (Button, Card, Input, Label, Alert, plus a hand-made Textarea)
- Firebase 12 (Authentication + Cloud Firestore)
- Firebase Hosting

## Routes

| Path | Access | Page |
| --- | --- | --- |
| `/` | Public | Landing page |
| `/login` | Public | Login |
| `/register` | Public | Registration |
| `/dashboard` | Protected | Workspace overview |
| `/notes` | Protected | Notes management |
| `*` | Public | Not-found page |

## Installation

Requirements: Node.js 20 or newer, npm, and a Firebase project.

```
git clone https://github.com/hafiznaheean/campus-workspace.git
cd campus-workspace
npm install
```

Create your `.env` file (see the next section), then start the development server:

```
npm run dev
```

Open the local address printed in the terminal (usually http://localhost:5173).

To create a production build:

```
npm run build
```

## Environment Variables

Firebase web configuration is read from environment variables, so no secrets are stored in the code. The real `.env` file is excluded from Git (it is listed in `.gitignore`).

1. Copy the example file:

   ```
   copy .env.example .env
   ```

2. Open `.env` and replace each placeholder with the values from your Firebase project (Firebase Console > Project settings > General > Your apps > Web app):

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Vite only exposes variables that start with `VITE_`. Never commit the real `.env` file.

## Firebase Configuration

1. Create a project in the [Firebase Console](https://console.firebase.google.com).
2. Add a **Web app** and copy its configuration values into `.env`.
3. **Authentication > Sign-in method:** enable **Email/Password**. Optionally enable **Google**.
4. **Authentication > Settings > Authorized domains:** make sure your deployed domain (`campus-workspace-hafiz.web.app`) is listed. `localhost` is allowed by default for development.
5. **Firestore Database:** create a database, then publish the security rules below (Firestore Database > Rules > Publish).

### Firestore Data Model

One collection only: `notes`.

| Field | Type |
| --- | --- |
| `title` | String |
| `content` | String |
| `userId` | String (Firebase Authentication UID) |
| `createdAt` | Timestamp |

## Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{noteId} {
      function isInstitutionalUser() {
        return request.auth != null
          && request.auth.token.email_verified == true
          && request.auth.token.email.matches('.*@([A-Za-z0-9-]+\\.)*ac\\.bd$');
      }
      allow read, delete: if isInstitutionalUser() && resource.data.userId == request.auth.uid;
      allow create: if isInstitutionalUser()
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.keys().hasOnly(['title','content','userId','createdAt'])
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.createdAt is timestamp;
      allow update: if isInstitutionalUser()
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.keys().hasOnly(['title','content','userId','createdAt'])
        && request.resource.data.title is string
        && request.resource.data.content is string;
    }
  }
}
```

What the rules enforce:

- The user must be signed in, with a verified email ending in `@ac.bd` (subdomains allowed).
- A user can only read, update or delete notes whose `userId` matches their own UID.
- New notes must carry the user's own UID, contain only the four expected fields, and have the correct types.
- All other collections are denied by default.

## Deployment (Firebase Hosting)

The app is deployed as a single-page app, so direct visits and refreshes on `/login`, `/notes` and other routes work without a 404.

1. Install the Firebase CLI and sign in:

   ```
   npm install -g firebase-tools
   firebase login
   ```

2. Initialize hosting in the project folder:

   ```
   firebase init hosting
   ```

   - Use an existing project and select your Firebase project
   - Public directory: `dist`
   - Configure as a single-page app (rewrite all URLs to `/index.html`): **Yes**
   - Set up automatic builds with GitHub: **No**

   The generated `firebase.json` contains:

   ```json
   {
     "hosting": {
       "public": "dist",
       "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
       "rewrites": [{ "source": "**", "destination": "/index.html" }]
     }
   }
   ```

3. Build and deploy:

   ```
   npm run build
   firebase deploy --only hosting
   ```

4. Add the deployed domain to **Firebase Authentication > Settings > Authorized domains** if it is not already listed.

## Security Notes

- Passwords and authentication tokens are never stored in Firestore or `localStorage`; Firebase Authentication manages sessions.
- The real `.env` file is excluded from Git and from the submitted ZIP. Only `.env.example` with placeholders is committed.
- Email-domain validation is applied in the interface and reinforced by the Firestore Security Rules.
