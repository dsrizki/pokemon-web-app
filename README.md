# Pokemon Web App

### Tech Stack

-   **Frontend:** React, Vite, TypeScript
-   **Backend:** Node.js, Express, TypeScript
-   **Database:** SQLite
-   ~~**Build & Deployment:** Docker, GCP Cloud Storage (frontend), Cloud Run (backend)~~
-   **Other Tools:** Nodemon (dev), Vite dev server, ESLint, Prettier

### Create Database

from > server/src/db/db.sql

### Run backend

```bash
cd server
npm install
```

## Create new .env file

```
PORT=3000
JWT_SECRET=cihuy
```

```bash
nodemon
```

---

### Run frontend

```bash
cd client
npm install --legacy-peer-deps
```

## Create new .env file

```
VITE_API_URL=http://localhost:3000/api
```

```bash
npm run dev
```

-   Open http://localhost:5173
