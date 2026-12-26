# Second Brain (YOUR IDEA)

A full-stack personal knowledge management ("Second Brain") web application built with **React, TypeScript, Tailwind CSS, Express, and MongoDB**. It lets students, developers, researchers, and creators save, organize, search, and revisit YouTube videos, Twitter/X posts, articles, PDFs, audio, video files, images, and text notes in one unified vault.

---

## Key Features

- **In-App Media Playback**: Watch YouTube links (`youtube.com`, `youtu.be`, `/shorts`, `/live`, with timestamp support) and uploaded videos/audio directly inside cards without leaving the app.
- **Flexible Content Creation**: Save items using an optional URL, a local file upload (PDF, audio, video, image, or text up to 25 MB), or plain text notes—or combine a link, uploaded file, and notes together.
- **Smart Knowledge Vault**: Live search across titles, descriptions, and `#tags`, plus dynamic content-type filter pills (`all`, `youtube`, `twitter`, `pdf`, `video`, `audio`, `text`, etc.).
- **Persistent Light & Dark Mode**: Theme preference is saved in `localStorage` and applied across all pages.
- **JWT Authentication**: Secure user registration and login with `bcrypt` password hashing and Bearer JWT tokens.
- **Shareable Links (Backend API)**: Generate and resolve public share hashes for a user's saved content.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, Axios, GSAP, React Icons |
| **Backend** | Node.js, Express 5, TypeScript, Mongoose (MongoDB), JWT, bcrypt, Zod |
| **Storage** | MongoDB (users, content metadata, share links) + Local Disk (`backend/uploads/`) for uploaded files |

---

## System Architecture

```mermaid
flowchart LR
    User["User Browser"] -->|"React Router UI"| FE["Frontend (Vite + React :5173)"]
    FE -->|"Axios + Bearer JWT"| API["Backend API (Express :3000)"]
    FE -->|"Embeds / Media"| YT["YouTube & X/Twitter Embeds"]

    subgraph Backend["Backend Services"]
        API --> Auth["Auth Middleware (JWT)"]
        Auth --> UserCtrl["User Controller"]
        Auth --> ContentCtrl["Content Controller"]
        ContentCtrl -->|"Read / Write Files"| Uploads["Local Disk (/uploads)"]
    end

    UserCtrl -->|"Mongoose"| DB[("MongoDB")]
    ContentCtrl -->|"Mongoose"| DB
```

---

## Application & Data Workflows

### 1. Authentication & Vault Access Flow

```mermaid
sequenceDiagram
    actor U as User
    participant FE as Frontend (React)
    participant API as Express Backend
    participant DB as MongoDB

    U->>FE: Submit Sign Up (/signup)
    FE->>API: POST /api/v1/signup
    API->>DB: Hash password & create User
    DB-->>API: User saved
    API-->>FE: 200 OK -> Redirect to /signin

    U->>FE: Submit Sign In (/signin)
    FE->>API: POST /api/v1/signin
    API->>DB: Verify credentials
    API-->>FE: Return JWT token & username
    FE->>FE: Store token & username in localStorage

    U->>FE: Visit /home
    FE->>API: GET /api/v1/view_content (Authorization: Bearer token)
    API->>DB: Query Content by userId
    DB-->>API: Content list
    API-->>FE: Render filtered Knowledge Vault cards
```

### 2. Flexible Content Creation & File Upload Flow

```mermaid
flowchart TD
    Start["User opens /create"] --> PickType["Select Content Type (youtube, pdf, video, audio, text, etc.)"]
    PickType --> InputTitle["Enter Title & Notes (required)"]
    InputTitle --> Choice{"Optional Media Input"}
    Choice -->|"Paste URL"| Link["Optional Link / URL"]
    Choice -->|"Upload File (<= 25 MB)"| File["Read file as Base64 Data URL"]
    Choice -->|"Text Note Only"| NoMedia["No link or file required"]

    Link --> Submit["POST /api/v1/create"]
    File --> Submit
    NoMedia --> Submit

    Submit --> SaveFile{"Has fileData?"}
    SaveFile -->|"Yes"| Disk["Write to backend/uploads/uuid-filename"]
    Disk --> Mongo["Save Content doc with fileUrl & metadata"]
    SaveFile -->|"No"| Mongo
    Mongo --> Home["Redirect to /home & render card"]
```

---

## Data Model

```mermaid
erDiagram
    USER ||--o{ CONTENT : owns
    USER ||--o| LINK : shares

    USER {
        ObjectId _id PK
        string email
        string username
        string password
    }

    CONTENT {
        ObjectId _id PK
        ObjectId userId FK
        string title
        string type
        string link
        string fileUrl
        string fileName
        string fileMimeType
        string description
        string[] tags
    }

    LINK {
        ObjectId _id PK
        ObjectId userId FK
        string hash
    }
```

---

## Project Structure

```text
SecondBrain-main/
├── README.md
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── uploads/                        # Uploaded files served at /uploads
│   └── src/
│       ├── index.ts                    # Express app, CORS, JSON parser (50mb), /uploads static route
│       ├── db/
│       │   └── db.ts                   # MongoDB connection (MONGO_DB)
│       ├── middlewares/
│       │   └── auth.ts                 # Bearer JWT verification (sets req.userId)
│       ├── models/
│       │   ├── User.Schema.ts
│       │   ├── Content.Schema.ts
│       │   └── Link.Schema.ts
│       ├── controllers/
│       │   ├── User.contollers.ts      # Signup & Signin
│       │   └── Content.controllers.ts  # Create, View, Delete, Shareable Links, File Storage
│       └── routes/
│           ├── user.Route.ts           # /api/v1/signup, /api/v1/signin
│           └── Content.route.ts        # /api/v1/create, /view_content, /delete_content, /share
└── frontend/
    ├── package.json
    ├── index.html
    └── src/
        ├── App.tsx                     # Routes: /, /signup, /signin, /home, /about, /create
        ├── index.css                   # Tailwind CSS v4 & Inter font setup
        ├── api/
        │   └── axiosInstance.ts        # Axios client & VITE_API_BASE
        ├── Components/
        │   ├── LandingPage.tsx         # Hero landing page & app preview
        │   ├── Signin.tsx              # Login page
        │   ├── Signup.tsx              # Registration page
        │   ├── Mainpage.tsx            # Knowledge Vault dashboard, search & type filters
        │   ├── About.tsx               # Feature overview page
        │   ├── ToogleButton.tsx        # Persistent dark/light theme toggle
        │   └── LogoutButton.tsx
        └── pages/
            ├── Navbar.tsx              # Sticky navigation bar
            ├── Card.tsx                # Content card with inline YouTube/Video/Audio/PDF/Twitter rendering
            └── Createpage.tsx          # Flexible create form (link, file upload, tags, notes)
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB instance (local or MongoDB Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=3000
MONGO_DB=mongodb://localhost:27017/secondbrain
JWT_SECRET=your_jwt_secret_key
```

Build and start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Optionally create a `.env` file inside `frontend/` (defaults to `http://localhost:3000`):

```env
VITE_API_BASE=http://localhost:3000
```

Start the Vite development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API Reference

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/signup` | No | Register a new user (`email`, `username`, `password`) |
| `POST` | `/api/v1/signin` | No | Authenticate user and return JWT `token` + `username` |
| `POST` | `/api/v1/create` | Bearer JWT | Save new content (optional `link`, optional `fileData`, `title`, `type`, `description`, `tags`) |
| `GET` | `/api/v1/view_content` | Bearer JWT | Fetch all saved content for the authenticated user |
| `DELETE` | `/api/v1/delete_content/:contentId` | Bearer JWT | Delete a content item and its uploaded file (if any) |
| `POST` | `/api/v1/share` | Bearer JWT | Create or remove a shareable link hash |
| `GET` | `/api/v1/share/:shareableLink` | No | Fetch shared content by hash |
