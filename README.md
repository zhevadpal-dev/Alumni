# 🎓 Alumly — Modern Alumni & Career Network

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=flat&logo=github&logoColor=white)](https://github.com/zhevadpal-dev/Alumni)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Brand Guidelines](https://img.shields.io/badge/Brand-Alumly-16191C?style=flat&logo=markdown&logoColor=white)](./brand.md)
[![Design System](https://img.shields.io/badge/Design%20System-iOS%20Glassmorphism-FF528B?style=flat&logo=figma&logoColor=white)](./design.md)

**Alumly** is a modern, containerized career network and relational directory platform designed for higher education institutions to maintain enduring relationships with graduates, track career pathways, share premier job opportunities, and empower academic communities with an editorial, startup-grade experience.

The backend is built with **Node.js** and **Express**, utilizing **PostgreSQL** for relational data persistence, fully containerized with **Docker & Docker Compose** for streamlined deployment, and hosted on **GitHub** for version control and CI/CD pipelines.

---

## 🌐 Live Demo

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Alumly-16191c?style=for-the-badge&logo=render&logoColor=white)](https://alumly.onrender.com)

- **Live Website:** [https://alumly.onrender.com](https://alumly.onrender.com)
- **Interactive Swagger API Docs:** [https://alumly.onrender.com/api/swagger](https://alumly.onrender.com/api/swagger)

> [!NOTE]
> **Alumly** is deployed on Render's free tier. If the service has been idle, the very first request may take **30–50 seconds** to wake up while the instance spins up.

---

## 🎨 Brand & Design Documentation

Comprehensive specifications for the **Alumly** brand identity and iOS glassmorphism design language:

- 📖 **Brand Guidelines:** [Brand Guidelines (brand.md)](./brand.md) — Core brand identity, mission, voice & tone, custom vector logo & favicon, color system, and typographic hierarchy.
- 📐 **Design System:** [Design System (design.md)](./design.md) — iOS glassmorphism visual language, ambient peach-to-pink canvas gradient, 3-column CSS Grid navigation header, rounded form controls, and component recipes.

---

## 🚀 Key Features

- **👤 Alumni Profile Management:** Comprehensive tracking of contact information, academic records, graduation year, and ongoing career histories.
- **💼 Career & Opportunities Portal:** Job and internship board enabling alumni and partner organizations to share opportunities and track applications.
- **📅 Events & Reunions:** Scheduling and RSVP tracking for homecomings, professional webinars, networking sessions, and panels.
- **🤝 Alumni Networking & Mentorship:** Directory search and mentorship matching connecting current students with established alumni.
- **📊 Analytics & Institutional Insights:** Aggregated metrics on employment rates, industry distribution, and geographic alumni dispersal.
- **🔐 Authentication & Role-Based Access Control:** HMAC-SHA256 signed HTTP-only cookie sessions, `crypto.scrypt` salted password hashing, mandatory KVKK consent, dynamic role-based navigation, data-isolated personal workspaces (`/my-applications`, `/my-jobs`, `/profile`), and an `Admin`-only management dashboard (`/admin`).

---

## 🛠️ Technology Stack

| Domain | Technology | Description |
| :--- | :--- | :--- |
| **Runtime & Backend** | [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/) | Non-blocking, asynchronous RESTful API framework |
| **Database** | [PostgreSQL 15](https://www.postgresql.org/) | ACID-compliant relational database management system |
| **Containerization** | [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/) | Isolated, reproducible container execution environments |
| **Version Control** | [Git](https://git-scm.com/) & [GitHub](https://github.com/) | Source code management, issue tracking, and workflow automation |
| **Authentication** | HMAC-SHA256 Signed HTTP-Only Cookies & `crypto.scrypt` | Tamper-proof session cookies, live DB role sync, and memory-hard salted password hashing |

---

## 🏛️ MVC Architecture & Project Structure

The Alumly backend follows the **Model-View-Controller (MVC)** architectural design pattern to achieve a strict separation of concerns, high maintainability, testability, and scalability.

```
                                 ┌─────────────────────────┐
                                 │   Client (Browser/API)  │
                                 └────────────┬────────────┘
                                              │ HTTP Request
                                              ▼
                                 ┌─────────────────────────┐
                                 │   Main App (app.js)     │
                                 │   & Middleware Stack    │
                                 └────────────┬────────────┘
                                              │
                                              ▼
                                 ┌─────────────────────────┐
                                 │  Routes (src/routes/)   │
                                 │  - Endpoint definitions │
                                 │  - URL / Method routing │
                                 └────────────┬────────────┘
                                              │
                                              ▼
                               ┌─────────────────────────────┐
                               │ Controllers                 │
                               │ (src/controllers/)          │
                               │ - Input validation          │
                               │ - Request orchestration     │
                               │ - Business workflow logic   │
                               └───┬─────────────────────┬───┘
                                   │                     │
                     Fetches / Mutates                   │ Sends data / triggers
                     data entity                         │ presentation
                                   ▼                     ▼
              ┌──────────────────────────┐         ┌──────────────────────────┐
              │   Models (src/models/)   │         │   Views (src/views/)     │
              │ - Data layer & schema    │         │ - HTML presentation      │
              │ - State management       │         │ - Browser UI templates   │
              │ - Database abstraction   │         └─────────────┬────────────┘
              └────────────┬─────────────┘                       │
                           │                                     │
                           └───────────────┬─────────────────────┘
                                           │
                                           ▼
                               ┌─────────────────────────────┐
                               │     HTTP Response           │
                               │ (JSON Payload / HTML Page)  │
                               └───────────┬─────────────────┘
                                           │
                                           ▼
                                 ┌─────────────────────────┐
                                 │         Client          │
                                 └─────────────────────────┘
```

---

### 📂 Directory & File Hierarchy

```text
Alumni/
├── src/
│   ├── config/                      # CONFIGURATION LAYER (Database & Environment)
│   │   └── db.js                    # PostgreSQL connection pool, query helper & connection test
│   │
│   ├── migrations/                  # DATABASE MIGRATIONS (DDL & Seed Data)
│   │   ├── 001_create_initial_tables.sql # PostgreSQL schema for users, announcements & seed data
│   │   ├── 002_create_job_postings_table.sql # PostgreSQL schema for job_postings, indexes & seed data
│   │   ├── 003_create_applications_table.sql # PostgreSQL schema for applications, composite uniqueness & seed data
│   │   └── runner.js                # Migration runner script (executed via npm run migrate)
│   │
│   ├── factories/                   # FACTORY LAYER (Test & Mock Data Generation)
│   │   ├── announcementFactory.js   # Announcement factory (buildAnnouncement, createAnnouncements)
│   │   ├── jobPostingFactory.js     # Job posting factory (buildJobPosting, createJobPostings)
│   │   ├── applicationFactory.js    # Application factory (buildApplication, createApplications)
│   │   └── userFactory.js           # User factory (buildUser, createUsers)
│   │
│   ├── seeds/                       # DATABASE SEEDERS
│   │   └── seed.js                  # Database seeder (safe truncate, default data + factory generation)
│   │
│   ├── models/                      # MODEL LAYER (Data Access & Relational Persistence)
│   │   ├── announcementModel.js     # Announcement entity with PostgreSQL CRUD & User relations
│   │   ├── jobPostingModel.js       # JobPosting entity with PostgreSQL CRUD & User relations
│   │   ├── applicationModel.js      # Application entity (Many-to-Many action table with PostgreSQL CRUD & joins)
│   │   ├── userModel.js             # User entity with PostgreSQL CRUD & Announcement/Job/Application relations
│   │   └── index.js                 # Central model aggregator & relational registry (RELATIONS)
│   │
│   ├── views/                       # VIEW LAYER (Presentation & UI)
│   │   ├── announcementViews.js     # Server-rendered HTML templates for announcements (List, Detail, Form)
│   │   ├── htmlViews.js             # Server-rendered HTML page templates (Home, About, Users)
│   │   ├── jobViews.js              # Server-rendered HTML templates for Job Board UI (List, Detail, Form)
│   │   ├── applicationViews.js      # Server-rendered HTML templates for Application Tracking UI (Dashboard, Dossier)
│   │   └── 404.html                 # Generic user-friendly 404 HTML Error Page (Page Not Found)
│   │
│   ├── controllers/                 # CONTROLLER LAYER (Application & Business Logic)
│   │   ├── apiAnnouncementController.js # RESTful API controller for /api/announcements (JSON CRUD, status codes)
│   │   ├── announcementController.js    # Web MVC controller for /announcements (HTML views & web responses)
│   │   ├── apiUserController.js     # RESTful API controller for /api/users (JSON CRUD, status codes)
│   │   ├── userController.js        # Web MVC controller for /users (HTML views & web responses)
│   │   ├── apiJobController.js      # RESTful API controller for /api/jobs (JSON CRUD, status codes)
│   │   ├── jobController.js         # Web MVC controller for /jobs (HTML job board & apply form)
│   │   ├── apiApplicationController.js # RESTful API controller for /api/applications (JSON CRUD, Many-to-Many actions)
│   │   ├── applicationController.js # Web MVC controller for /applications (HTML candidate tracking dashboard)
│   │   ├── healthController.js      # System health telemetry, uptime, memory & OS metrics
│   │   ├── coreController.js        # Lab endpoints, greeting generators, math calculations
│   │   └── swaggerController.js     # Swagger UI page rendering & OpenAPI JSON provider
│   │
│   ├── routes/                      # ROUTING LAYER (Endpoint Definitions & Dispatching)
│   │   ├── index.js                 # Central router aggregating all sub-routers
│   │   ├── apiAnnouncementRoutes.js # RESTful API announcement routes (/api/announcements, /api/announcements/:id)
│   │   ├── announcementRoutes.js    # Web MVC announcement routes (/announcements, /announcements/:id)
│   │   ├── apiUserRoutes.js         # RESTful API user routes (/api/users, /api/users/:id)
│   │   ├── userRoutes.js            # Web MVC user routes (/users, /users/:id)
│   │   ├── apiJobRoutes.js          # RESTful API job posting routes (/api/jobs, /api/jobs/:id)
│   │   ├── jobRoutes.js             # Web MVC job posting routes (/jobs, /jobs/:id)
│   │   ├── apiApplicationRoutes.js  # RESTful API application routes (/api/applications, /api/applications/:id)
│   │   ├── applicationRoutes.js     # Web MVC application routes (/applications, /applications/:id)
│   │   ├── healthRoutes.js          # Health check endpoints (/api/health, /health)
│   │   ├── coreRoutes.js            # Base routes (/, /home, /about, /hello, /sum)
│   │   └── swaggerRoutes.js         # Documentation routes (/api/swagger, /api/swagger.json)
│   │
│   ├── docs/                        # DOCUMENTATION LAYER (OpenAPI & Interactive UI)
│   │   ├── swaggerSpec.js           # OpenAPI 3.0 specification definition (paths, schemas)
│   │   └── swaggerUiHtml.js         # Swagger UI HTML shell generator with CDN bundles
│   │
│   ├── middlewares/                 # MIDDLEWARE LAYER (Request Lifecycle & Processing)
│   │   ├── logger.js                # Global HTTP request logger middleware ([time] [method] [route] [res.type] [duration])
│   │   ├── guardian404.js           # 404 Guardian middleware (structured JSON for /api/*, HTML page for web)
│   │   ├── guardian5xx.js           # 5xx Guardian middleware (Global Error Handler) catching unhandled exceptions
│   │   └── asyncHandler.js          # Asynchronous handler wrapper routing promise rejections to next(err)
│   │
│   └── app.js                       # Express app configuration, CORS, parsers, route mounting
│
├── logs/                            # APPLICATION LOGS (Excluded from version control via .gitignore)
│   └── error.logs                   # Persistent forensic error log file ([timestamp] [status] [method] [path] stack)
├── index.js                         # Production server entrypoint binding HTTP listener (PORT 5001)
├── Dockerfile                       # Multi-stage production Node.js 20 Alpine container image
├── docker-compose.yml               # Multi-container orchestration (Node app & PostgreSQL db)
├── .dockerignore                    # Build context exclusions (node_modules, logs, .git)
├── .env.example                     # Environment configuration variable template
├── .env                             # Local environment variables (PORT, DB credentials)
├── .gitignore                       # Git repository ignore rules
├── alumni-api.postman_collection.json # Complete Postman API collection (v2.1 format)
├── tests/                           # TEST SUITE & VERIFICATION
│   └── forgetting-test.sh           # Automated in-memory lifecycle verification script (Forgetting Test)
├── docs/                            # ARCHITECTURAL DOCUMENTATION
│   └── ddd.md                       # Comprehensive Data Design & Architecture Documentation (DDD)
├── brand.md                         # Alumly Brand Guidelines, Identity & Voice Specification
├── design.md                        # Master Design System (iOS Glassmorphism, Ambient Gradient & 3-Column Header)
├── package.json                     # Node.js project manifest, dependencies, and npm scripts
└── README.md                        # Master project documentation
```

---

### 🧩 Architectural Layers & Responsibilities

#### 1. 🗄️ Model Layer (`src/models/`)
- Encapsulates entity representation, data validation, and persistence operations completely decoupled from HTTP/controller logic.
- **PostgreSQL Relational Persistence:** Directly connects to PostgreSQL 15 via a robust connection pool (`src/config/db.js`), executing parameterized SQL queries (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) with ACID transaction safety and persistent named volume storage.
- **`userModel.js`**: Features complete async/await CRUD operations, schema validation, multi-criteria filtering, and data consistency safeguards.

##### 📋 User Entity Schema

| Attribute | Type | Required | Description | Example |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `Integer` | System-generated | Unique auto-increment primary key | `1` |
| `name` | `String` | Yes | Full name of the user / graduate | `"Zeynep Naz"` |
| `email` | `String` | Yes (Unique) | Unique, validated email (case-insensitive) | `"zeynep@example.com"` |
| `role` | `String` | No (Default: `'alumni'`) | Allowed values: `alumni`, `student`, `faculty`, `admin` | `"alumni"` |
| `department` | `String` | No | Degree program or academic department | `"Computer Engineering"` |
| `graduationYear` | `Integer` | No | Valid graduation year between 1900 and 2100 | `2024` |
| `phone` | `String` | No | Contact phone number | `"+90 555 123 4567"` |
| `company` | `String` | No | Current company / employer | `"Tech Corp"` |
| `jobTitle` | `String` | No | Current job or professional title | `"Software Engineer"` |
| `createdAt` | `ISO 8601 String` | System-generated | Timestamp of creation | `"2026-10-07T07:30:00.000Z"` |
| `updatedAt` | `ISO 8601 String` | System-generated | Timestamp of last modification (PUT/PATCH) | `"2026-10-07T07:35:00.000Z"` |

##### 🛠️ Implemented CRUD Functions (Async / PostgreSQL)

```javascript
const UserModel = require('../models/userModel');

// 1. CREATE (C)
const newUser = await UserModel.create({
  name: 'Ayşe Kaya',
  email: 'ayse@example.com',
  role: 'alumni',
  department: 'Electrical Engineering',
  graduationYear: 2022
});

// 2. READ (R)
const allUsers     = await UserModel.findAll();                      // All records
const filtered     = await UserModel.findAll({ role: 'alumni' });   // Filter by role
const searched     = await UserModel.findAll({ search: 'Kaya' });   // Free text search
const paginated    = await UserModel.findAll({ page: 1, limit: 10 });// Pagination
const userById     = await UserModel.findById(1);                    // Find by primary ID
const userByEmail  = await UserModel.findByEmail('ayse@example.com');// Case-insensitive email
const isExisting   = await UserModel.exists(1);                      // Boolean existence check
const totalCount   = await UserModel.count({ role: 'alumni' });      // Filtered record count

// 3. UPDATE (U)
// Full replacement (PUT semantics - requires name & email)
const updatedUser  = await UserModel.update(1, {
  name: 'Ayşe Kaya Demir',
  email: 'ayse.demir@example.com',
  department: 'Computer Science',
  graduationYear: 2022
});

// Partial modification (PATCH semantics - modifies only provided keys)
const patchedUser  = await UserModel.patch(1, {
  department: 'Software Engineering',
  graduationYear: 2023
});

// 4. DELETE (D)
const deletedUser  = await UserModel.delete(1);                      // Delete by ID
```

##### 🛡️ Validation & Data Integrity Safeguards (User)
- **Email Uniqueness:** Enforces unique emails across the database schema (`UNIQUE` constraint) and model validation.
- **Format Validation:** RFC-compliant regex validation (`isValidEmail()`) ensures emails are structurally valid.
- **Role Enforcement:** Restricts roles strictly to predefined whitelist (`alumni`, `student`, `faculty`, `admin`).
- **Graduation Year Range:** Enforces realistic integer years between 1900 and 2100.
- **ACID Transactions & Safe Queries:** Parameterized SQL queries via `pg.Pool` protect against SQL injection and guarantee transactional integrity.

---

- **`announcementModel.js`**: Provides persistent PostgreSQL data access for institutional announcements, events, and news updates with full async CRUD capabilities, parameterized SQL queries, search, and category validation.

##### 📋 Announcement Entity Schema

| Attribute | Type | Required | Description | Example |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `Integer` | System-generated | Unique auto-increment primary key | `1` |
| `title` | `String` | Yes | Headline / title of the announcement | `"Annual Alumni Homecoming 2026"` |
| `content` | `String` | Yes | Full announcement body text | `"We are thrilled to welcome all alumni..."` |
| `author` | `String` | No (Default: `'Alumni Relations Office'`) | Department or person publishing the notice | `"Alumni Relations Office"` |
| `category` | `String` | No (Default: `'General'`) | Whitelist: `General`, `Event`, `Career`, `Academic`, `News`, `Urgent` | `"Event"` |
| `createdAt` | `ISO 8601 String` | System-generated | Timestamp of creation | `"2026-10-01T10:00:00.000Z"` |
| `updatedAt` | `ISO 8601 String` | System-generated | Timestamp of last modification | `"2026-10-01T10:00:00.000Z"` |

##### 🛠️ Implemented Announcement CRUD Functions (Async / PostgreSQL)

```javascript
const AnnouncementModel = require('../models/announcementModel');

// 1. CREATE (C)
const newNotice = await AnnouncementModel.create({
  title: 'Spring 2026 Career Fair',
  content: 'Join over 50 top employers on campus for internships and full-time hiring.',
  author: 'Career Development Center',
  category: 'Career'
});

// 2. READ (R)
const allNotices = await AnnouncementModel.getAll();                      // All records (sorted newest first)
const filtered   = await AnnouncementModel.getAll({ category: 'Event' }); // Filter by category
const searched   = await AnnouncementModel.getAll({ search: 'Career' });  // Free text search in title/content/author
const paginated  = await AnnouncementModel.getAll({ page: 1, limit: 10 });// Pagination
const noticeById = await AnnouncementModel.getById(1);                    // Find by primary ID
const isExisting = await AnnouncementModel.exists(1);                    // Boolean existence check
const count      = await AnnouncementModel.count({ category: 'Career' }); // Filtered record count

// 3. UPDATE (U)
const updatedNotice = await AnnouncementModel.update(1, {
  title: 'Annual Alumni Homecoming 2026 - Registration Open',
  category: 'Event'
});

// 4. DELETE (D)
const deletedNotice = await AnnouncementModel.delete(1);                  // Delete by ID
```

##### 🛡️ Validation & Data Integrity Safeguards (Announcement)
- **Required Fields:** Enforces mandatory presence of non-empty `title` and `content`.
- **Category Whitelist:** Restricts category values strictly to `General`, `Event`, `Career`, `Academic`, `News`, `Urgent`.
- **Relational Integrity (`author_id`):** Links each notice to a verified author user in PostgreSQL with `ON DELETE SET NULL` cascade safety.
- **Relational Persistence & Automated Timestamps:** Records are persisted in PostgreSQL with automated `created_at` and `updated_at` timestamps.

---

- **`jobPostingModel.js`**: Provides persistent PostgreSQL data access for career postings and opportunities shared by alumni and recruiters, featuring full CRUD, relational poster joins, filtering, and constraint validation.

##### 📋 JobPosting Entity Schema

| Attribute | Type | Required | Description | Example |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `Integer` | System-generated | Unique auto-increment primary key | `1` |
| `title` | `String` | Yes | Job position title | `"Senior Backend Engineer"` |
| `company` | `String` | Yes | Hiring enterprise name | `"TechCorp Solutions"` |
| `location` | `String` | No (Default: `'Remote'`) | Workplace location | `"Istanbul / Remote"` |
| `jobType` | `String` | No (Default: `'Full-Time'`) | Employment category | `"Full-Time"`, `"Internship"` |
| `description` | `String` | Yes | Role responsibilities & overview | `"Architect high-throughput microservices..."` |
| `requirements` | `String` | No | Qualifications & prerequisites | `"3+ years Node.js, PostgreSQL, Docker"` |
| `salaryRange` | `String` | No | Compensation package | `"$85,000 - $115,000"` |
| `applicationUrl`| `String` | No | External application portal link | `"https://careers.example.com/apply"` |
| `contactEmail` | `String` | No | Recruiter / inquiry email | `"recruiting@example.com"` |
| `posterId` | `Integer` | No (Relational FK) | ID of User posting the opportunity | `1` |
| `status` | `String` | No (Default: `'Active'`) | Publication status | `"Active"`, `"Closed"` |
| `deadline` | `TIMESTAMPTZ` | No | Application closing timestamp | `"2026-12-31T23:59:59Z"` |

- **`applicationModel.js`**: Implements the Many-to-Many action table connecting `User` (candidate) and `JobPosting` (career opening). Features full async CRUD, composite uniqueness safeguards (`uq_applications_user_job`), review lifecycle transitions, and eager-loaded detail joins.

##### 📋 Application Entity Schema

| Attribute | Type | Required | Description | Example |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `Integer` | System-generated | Unique auto-increment primary key | `1` |
| `userId` | `Integer` | Yes (FK) | Candidate User ID (`users.id` with `CASCADE` delete) | `2` |
| `jobId` | `Integer` | Yes (FK) | Target Job Posting ID (`job_postings.id` with `CASCADE` delete) | `1` |
| `status` | `String` | No (Default: `'Submitted'`) | Review status: `Submitted`, `Under Review`, `Shortlisted`, `Interview Scheduled`, `Accepted`, `Rejected`, `Withdrawn` | `"Submitted"` |
| `coverLetter` | `String` | No | Candidate introductory statement | `"Excited to apply for this backend role..."` |
| `resumeUrl` | `String` | No | Link to candidate CV / resume | `"https://storage.example.com/resumes/cv.pdf"` |
| `notes` | `String` | No | Reviewer / recruiter notes | `"Initial phone screening passed."` |
| `appliedAt` | `TIMESTAMPTZ` | System-generated | Application timestamp | `"2026-10-21T10:00:00.000Z"` |
| `createdAt` | `TIMESTAMPTZ` | System-generated | Database row creation timestamp | `"2026-10-21T10:00:00.000Z"` |
| `updatedAt` | `TIMESTAMPTZ` | System-generated | Last modification timestamp | `"2026-10-21T10:00:00.000Z"` |

##### 💻 Model Relations & Relational Methods (`src/models/index.js`)

The system establishes explicit domain associations across all platform entities:

```javascript
const { UserModel, AnnouncementModel, JobPostingModel, ApplicationModel, RELATIONS } = require('./models');

// 1. One-to-Many & Many-to-Many via UserModel:
const userWithRelations = await UserModel.findByIdWithRelations(1);
// userWithRelations.announcements -> Announcements authored by User #1
// userWithRelations.jobPostings   -> Job postings posted by User #1
// userWithRelations.applications  -> Applications submitted by User #1
// userWithRelations.appliedJobs   -> Job postings User #1 applied to (Many-to-Many)

const userApps = await UserModel.getApplications(1);
const appliedJobs = await UserModel.getAppliedJobs(1);

// 2. One-to-Many & Many-to-Many via JobPostingModel:
const jobApps = await JobPostingModel.getApplications(1); // Applications submitted for Job #1
const applicants = await JobPostingModel.getApplicants(1); // Users who applied for Job #1 (Many-to-Many)
const jobPoster = await JobPostingModel.getPoster(1);     // User who posted Job #1

// 3. Application Entity with Eager-Loaded Joins:
const appWithDetails = await ApplicationModel.getByIdWithDetails(1);
// appWithDetails.applicant -> { id, name, email, role, department }
// appWithDetails.job       -> { id, title, company, location, jobType, status }
```

#### 2. 🎨 View Layer (`src/views/`)
- Responsible for the presentation output sent to clients, cleanly decoupling UI layout, CSS styling, and HTML templates from controller orchestration.
- **Direct PostgreSQL Integration & Live Feedback:** All views are connected directly to PostgreSQL data queries, featuring live database connection badges (`🐘 PostgreSQL Database: Connected`), dismissible flash alert banners (`renderFlashBanner`), and defensive error styling for database constraint failures.
- **`announcementViews.js`**: Generates responsive, modern server-rendered HTML management interfaces:
  - **`GET /announcements` (Directory & Management View):** Renders `renderList(announcements, filter)` with analytical summary cards, live PostgreSQL records count, visual flash feedback alerts, tabular listings with action buttons, and an embedded quick-publish form.
  - **`GET /announcements/new` (Creation Form):** Renders `renderNewForm()` with accessible inputs, category selector, author override, and responsive design.
  - **`GET /announcements/:id` (Detail View):** Renders `renderDetail(announcement, query)` directly fetching from PostgreSQL by primary key ID with timestamps, author attribution, and flash status banners.
  - **`GET /announcements/:id/edit` (Edit Form):** Renders `renderEditForm(announcement, query)` pre-populated with live database values for updates.
  - **Success & Confirmation Views:** `renderCreateSuccess(announcement)`, `renderUpdateSuccess(announcement)`, `renderDeleteSuccess(announcement)` or automatic redirect with immediate table re-rendering.
- **`htmlViews.js`**: Generates responsive, server-rendered HTML view templates:
  - **`GET /users` (Directory & Form View):** Renders `renderUsersList(users, query)` displaying live database records, dismissible status alerts, and an embedded interactive HTML registration form (`<form action="/users" method="POST">`) inserting directly into PostgreSQL.
  - **`POST /users` (Create Action):** Inserts new records into PostgreSQL, automatically enforcing email uniqueness and role validation, then re-renders directory with flash confirmation.
  - **`GET /users/:id` (Profile View):** Renders `renderUserProfile(user, query)` directly fetching by ID from PostgreSQL with full attributes, timestamps, and edit/delete actions.
  - **`GET /users/:id/edit` (Edit View):** Renders `renderUserEditForm(user, query)` pre-populated with existing database attributes.
  - **`POST /users/:id/delete` (Delete Action):** Executes SQL `DELETE` in PostgreSQL and immediately redirects back to the directory table with the record removed and a green flash indicator.
  - **`GET /` & `GET /about`:** Renders baseline layout templates (`renderHome()`, `renderAbout()`).

#### 3. 🧠 Controller Layer (`src/controllers/`)
- Acts as the intermediary orchestrating application flow directly with the PostgreSQL connection pool.
- Accepts parsed HTTP requests from routes, executes defensive input validation, invokes appropriate database Model methods, selects output views or JSON representations, and emits HTTP status codes.
- **`apiAnnouncementController.js` (REST API Controller):**
  - Dedicated to `/api/announcements` and `/api/announcements/:id`.
  - Implements complete database-backed JSON CRUD operations: `getAll` (with SQL filtering by category, search, author, pagination), `getById`, `create`, `update`, `remove`.
  - Emits standardized JSON response contracts (`{ status: 'success', data: ... }`) and HTTP status codes (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, `204 No Content`).
- **`announcementController.js` (Web / MVC View Controller):**
  - Dedicated to `/announcements`, `/announcements/new`, `/announcements/:id`, `/announcements/:id/edit`, `/announcements/:id/delete`.
  - Implements web-oriented CRUD operations backed directly by PostgreSQL tables.
  - Form submissions write real rows into PostgreSQL; deletions execute SQL deletes and immediately redirect to the re-rendered table with flash notifications.
- **`apiUserController.js` (REST API Controller):**
  - Dedicated to `/api/users` and `/api/users/:id`.
  - Implements complete database-backed JSON CRUD operations: `getAllUsers` (with SQL filtering, search, pagination), `getUserById`, `createUser`, `updateUserPut`, `updateUserPatch`, `deleteUser`.
  - Emits standardized JSON response contracts (`{ status: 'success', data: ... }`) and HTTP status codes (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, `409 Conflict`).
- **`userController.js` (Web / MVC View Controller):**
  - Dedicated to `/users`, `/users/:id`, `/users/:id/edit`, `/users/:id/delete`.
  - Implements web-oriented CRUD operations backed directly by PostgreSQL tables.
  - Form submissions persist real rows; deletions execute SQL deletes and immediately reflect in the directory table with visual feedback; constraint violations (e.g. duplicate email) are caught and presented gracefully.
- **`healthController.js`**: Extracts node process uptime, platform architecture, and memory usage metrics (`rss`, `heapTotal`, `heapUsed`) for monitoring systems.
- **`coreController.js`**: Handles base endpoints, content-negotiated responses, arithmetic calculations (`/sum/:num1/:num2`), and personalized greetings.
- **`swaggerController.js`**: Serves the interactive Swagger UI and OpenAPI 3.0 specification JSON.

#### 4. 🚦 Routing Layer (`src/routes/`)
- Strictly maps incoming HTTP verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) and URL patterns to controller action handlers.
- Promotes modularity by partitioning routes into dedicated modules:
  - **`apiAnnouncementRoutes.js`**: Routes `/api/announcements` and `/api/announcements/:id` to `ApiAnnouncementController`.
  - **`announcementRoutes.js`**: Routes `/announcements`, `/announcements/new`, `/announcements/:id`, `/announcements/:id/edit`, `/announcements/:id/delete` to `AnnouncementController`.
  - **`apiUserRoutes.js`**: Routes `/api/users` and `/api/users/:id` to `ApiUserController`.
  - **`userRoutes.js`**: Routes `/users` and `/users/:id` to `UserController`.
  - **`healthRoutes.js`**: Routes `/api/health` and `/health` to `HealthController`.
  - **`coreRoutes.js`**: Routes `/`, `/home`, `/about`, `/hello`, `/sum` to `CoreController`.
  - **`swaggerRoutes.js`**: Routes `/api/swagger`, `/api/swagger.json` to `SwaggerController`.
  - **`index.js`**: Central router aggregating all sub-routers onto the main Express app.

#### 5. ⚙️ Application & Server Configuration (`src/app.js` & `index.js`)
- **`src/app.js`**: Configures middleware pipelines (CORS, JSON parser, urlencoded parser, multipart form parser) and mounts the master router. Decoupled from the port listener for seamless integration testing with supertest/jest.
- **`index.js`**: Server bootstrap entry point that imports `app.js`, reads the `PORT` environment variable (`5001`), and binds the HTTP server.

---

## Architecture & Layers

**Alumly** is structured as a cleanly layered Node.js / Express monolith where each layer has a single, well-defined responsibility. This separation keeps HTTP routing, security enforcement, business rules, rendering, and SQL persistence decoupled and easy to evolve.

| Layer | Actual Project Locations | Primary Responsibilities |
| :--- | :--- | :--- |
| **1. Presentation / View Layer** | `src/views/` (`htmlViews.js`, `authViews.js`, `jobViews.js`, `applicationViews.js`, `announcementViews.js`, `adminViews.js`, `workspaceViews.js`, `styles.js`, `404.html`), `public/`, `src/docs/` | Server-rendered Alumly iOS glassmorphism HTML pages, unified 3-column CSS Grid header, static assets, and interactive Swagger / OpenAPI UI. |
| **2. Routing & Middleware Layer** | `src/routes/` (`index.js`, `authRoutes.js`, `workspaceRoutes.js`, `adminRoutes.js`, `userRoutes.js`, `jobRoutes.js`, `applicationRoutes.js`, `announcementRoutes.js`, `api*Routes.js`) & `src/middlewares/` (`logger.js`, `session.js`, `authMiddleware.js`, `navMiddleware.js`, `asyncHandler.js`, `guardian404.js`, `guardian5xx.js`) | Maps URLs and HTTP verbs to handlers; handles request timing logs, signed cookie sessions (`AsyncLocalStorage`), RBAC & ownership guards, dynamic role navigation, and centralized 404/5xx error handling. |
| **3. Controller / Application Layer** | `src/controllers/` (`authController.js`, `workspaceController.js`, `adminController.js`, `userController.js`, `jobController.js`, `applicationController.js`, `announcementController.js`, `api*Controller.js`, `healthController.js`, `coreController.js`) | Orchestrates request workflows, performs content negotiation (HTML web views vs. JSON REST responses), sanitizes inputs, manages redirects/flash messages, and delegates work to domain/data layers. |
| **4. Service / Domain Layer** | `src/utils/password.js`, model domain validators in `src/models/`, and outbound service adapters | Enforces core domain invariants: `crypto.scrypt` password hashing & verification, 5-rule strong password policy, KVKK consent enforcement, role whitelisting, data isolation (`req.session.user.id`), and external service dispatch. |
| **5. Data Access / Database Layer** | `src/config/db.js`, `src/models/` (`userModel.js`, `jobPostingModel.js`, `applicationModel.js`, `announcementModel.js`), `src/migrations/` (`001`–`005`), `src/seeds/`, `src/factories/` | Manages the PostgreSQL 15 connection pool, executes parameterized SQL queries & relational joins, runs versioned DDL migrations, and generates test/seed data. |

### Request Flow Through Server Layers

```mermaid
flowchart TD
    Client["Client (Web Browser / REST API / Swagger UI)"]
    MW["Routing & Middleware Layer\n(logger → session → attachCurrentUser → navMiddleware → RBAC Guards)"]
    Ctrl["Controller / Application Layer\n(Web MVC & REST API Controllers)"]
    Domain["Service / Domain Layer\n(Validation, crypto.scrypt, KVKK Rules, Outbound Adapters)"]
    View["Presentation / View Layer\n(Alumly Glassmorphism Views & JSON Payloads)"]
    Data["Data Access Layer\n(src/models/ & src/config/db.js)"]
    DB[("PostgreSQL 15\n(alumni_db)")]
    Err["Error Guardians\n(guardian404.js / guardian5xx.js)"]

    Client -->|"HTTP Request"| MW
    MW -->|"Authorized Route"| Ctrl
    MW -.->|"Unmatched / Error"| Err
    Ctrl --> Domain
    Domain --> Data
    Data -->|"Parameterized SQL"| DB
    DB -->|"Rows / Result"| Data
    Data --> Ctrl
    Ctrl -->|"Render HTML / Format JSON"| View
    View -->|"HTTP Response"| Client
    Ctrl -.->|"next(err)"| Err
    Err -->|"404 Page / 500 JSON"| Client
```

---

## External Services (Out Services)

To keep **Alumly's** core application logic independent of third-party vendors, all communication with external infrastructure is designed around a decoupled **Service / Adapter Layer**. Controllers trigger domain-level intents (such as sending a welcome email or notifying an applicant), while the outbound adapter translates those intents into provider-specific API or protocol calls configured via `.env`.

### Mailing Service (Primary Outbound Service)

The **Mailing Service** is Alumly's primary external integration for transactional and community communications:

- **Welcome & Onboarding Emails:** Dispatched when a new `Student` or `Alumni` completes registration (`/register`), confirming their account and guiding them to the Job Board (`/jobs`) and personal profile (`/profile`).
- **Job Application Notifications:** Notifies applicants when their application is received or changes status (`Submitted` → `Under Review` → `Shortlisted` → `Interview Scheduled` → `Accepted`), and alerts alumni job posters when a new candidate applies to one of their listings (`/my-jobs`).
- **Password Reset & Account Security:** Delivers time-limited password recovery links and security alerts for password or role updates.
- **Institutional Announcements & Digests:** Distributes high-priority university bulletins and career event announcements published from the Admin Panel (`/admin`).

#### Provider-Agnostic Integration
- **Supported Transports:** Integrated via **Mailtrap SMTP (`src/services/mailService.js`)** with Nodemailer and easily swappable to **Resend**, **SendGrid**, or **Postmark**.
- **Environment-Driven Configuration:** Provider credentials and sender identity (`MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM`) remain strictly isolated in `.env` and excluded from Git.

### QR Code Service (QuickChart API — `Controller → Service → Provider`)

**Alumly** integrates an external QR Code generation service (**QuickChart QR API**, zero API key required) to power the frosted-glass **Digital Networking Card** displayed on every user profile (`/users/:id`):

- **Controller Layer (`src/controllers/userController.js`):** Resolves the request origin (`baseUrl`) dynamically in `GET /users/:id`, calls `qrService.getProfileQrCode(user, baseUrl)`, and passes `profileQrUrl` and `profileShareUrl` to the profile view.
- **Service Layer (`src/services/qrService.js`):** Encapsulates Alumly's profile-sharing domain logic (`${baseUrl}/users/${user.id}`), delegates external URL generation to `qrProvider`, and wraps execution safely so external failures never break profile rendering.
- **Provider Layer (`src/providers/qrProvider.js`):** Isolates the QuickChart QR API (`https://quickchart.io/qr`) with Ink Black (`#16191c`) modules, crisp white (`#ffffff`) background, `240px` size, and `margin=2`. Swapping to another QR provider (e.g., GoQR) requires editing only this single provider file.

### Dynamic Avatar Service (DiceBear API — `Controller → Service → Provider`)

**Alumly** integrates the external **DiceBear Avatar API v9** (illustrated character styles: `lorelei`, `notionists`, `avataaars`, `adventurer`, `micah`, zero API key required) with an interactive **Customize Your Avatar** studio on each member's profile:

- **Controller & Middleware Layer (`src/middlewares/authMiddleware.js`, `src/controllers/userController.js`):** Attaches `avatarUrl` via `avatarService.getUserAvatar(...)` onto `res.locals.currentUser` (for the top-right header pill), the Alumni Directory (`GET /users`), and profiles (`GET /users/:id`), and persists live user customizations via `POST /users/:id/avatar` (`requireAuth`, `requireOwnerOrAdmin`).
- **Service Layer (`src/services/avatarService.js`):** Resolves each member's persisted `avatar_style`, `avatar_seed` (falling back to name/email), and pastel `avatar_bg`, delegating URL generation to `avatarProvider` with safe error handling.
- **Provider Layer (`src/providers/avatarProvider.js`):** Encapsulates DiceBear v9 (`https://api.dicebear.com/9.x/<style>/svg`) style whitelisting and pastel background sanitization. Swapping to another avatar provider requires editing only this single provider file.

### Extensibility for Future External Services

Because outbound integrations sit behind thin, swappable adapters, **Alumly** can adopt additional external services using the exact same `Controller → Service → Provider` pattern without coupling vendor SDKs into Express controllers:

- **AI Services:** Resume review assistance, smart job-to-student recommendations, and alumni mentorship matching.
- **Notification & Messaging Gateways:** Real-time webhook, Slack/Discord, or mobile push alerts for urgent announcements and interview invites.
- **Event Ticketing & Billing:** Paid reunion/homecoming ticketing or institutional sponsorship workflows.

### Alumly Server & External Services Architecture

```mermaid
flowchart LR
    subgraph Alumly["Alumly Server (Node.js / Express)"]
        Controllers["Controller & Middleware Layer\n(Auth, Users, Admin, attachCurrentUser)"]
        Services["Service Layer\n(mailService.js, qrService.js, avatarService.js)"]
        Providers["Provider Layer\n(SMTP Transport, qrProvider.js, avatarProvider.js)"]
        Controllers --> Services --> Providers
    end

    subgraph OutServices["External Services (Out Services)"]
        Mail["Mailing Provider (Active)\nMailtrap SMTP / Nodemailer\n• Welcome Emails\n• Password Reset Links\n• Admin Mail Test"]
        QR["QR Code Provider (Active)\nQuickChart QR API\n• Digital Networking Card\n• Scannable Profile Links"]
        Avatar["Avatar Provider (Active)\nDiceBear API v9 (glass)\n• Profile & Directory Avatars\n• Header Session Pill"]
        Future["Future Services (Extensible)\nAI • Notifications • Billing"]
    end

    Providers <-->|"SMTP / TLS"| Mail
    Providers <-->|"HTTPS Image URL"| QR
    Providers <-->|"HTTPS SVG URL"| Avatar
    Providers -.->|"HTTPS REST API (Future)"| Future
```

---

## 🗄️ Data Design & Architecture

Alumly employs a structured relational data model strictly encapsulated within the **Model Layer** (`src/models/`):

- **PostgreSQL Relational Persistence:** Active models ([`userModel.js`](src/models/userModel.js) and [`announcementModel.js`](src/models/announcementModel.js)) connect to PostgreSQL 15 (`alumni_db` container) via a robust connection pool (`src/config/db.js`), using parameterized SQL queries with ACID guarantees and named volume persistence (`postgres_data`).
- **Factory Pattern & Mock Generators (`src/factories/`):**
  - **`userFactory.js`**: Implements `buildUser(overrides)` and `createUsers(count, overrides)` to generate realistic mock users with normalized ASCII emails, randomized roles (`alumni`, `student`, `teacher`), departments, and graduation years.
  - **`announcementFactory.js`**: Implements `buildAnnouncement(overrides)` and `createAnnouncements(count, overrides)` to generate institutional announcements with realistic titles, bodies, authors, and whitelisted categories.
- **Database Migrations & Seeding:**
  - **DDL Migration (`src/migrations/runner.js`):** Sequentially executes all pending `.sql` migration files (`001_create_initial_tables.sql`, `002_create_job_postings_table.sql`) via `npm run migrate` or `docker compose exec app npm run migrate`.
  - **Database Seeder (`src/seeds/seed.js`):** Safely truncates tables (`TRUNCATE ... RESTART IDENTITY CASCADE`) and populates default users (Said Hasan, Zeynep Naz, Ece, Rumeysa, Ceyda) alongside factory-generated alumni records and initial announcements via `npm run seed` or `docker compose exec app npm run seed`.
- **Domain Validation & Integrity Rules:**
  - **User Entity:** Enforces mandatory RFC-compliant emails (`UNIQUE` constraint & case-insensitive validation), whitelist role authorization (`alumni`, `student`, `faculty`, `teacher`, `admin`), and valid graduation years (1900–2100).
  - **Announcement Entity:** Enforces mandatory title/content bodies, category whitelist (`General`, `Event`, `Career`, `Academic`, `News`, `Urgent`), and automated timestamps.
- **Relational Schema:**
  - `users`: `id` (SERIAL PK), `name` (VARCHAR), `email` (VARCHAR UNIQUE NOT NULL), `role` (VARCHAR), `department` (VARCHAR), `graduation_year` (INTEGER), `created_at` (TIMESTAMP), `updated_at` (TIMESTAMP).
  - `announcements`: `id` (SERIAL PK), `title` (VARCHAR NOT NULL), `content` (TEXT NOT NULL), `author` (VARCHAR), `category` (VARCHAR), `created_at` (TIMESTAMP), `updated_at` (TIMESTAMP).
  - `job_postings`: `id` (SERIAL PK), `title` (VARCHAR NOT NULL), `company` (VARCHAR NOT NULL), `location` (VARCHAR), `job_type` (VARCHAR), `description` (TEXT NOT NULL), `requirements` (TEXT), `salary_range` (VARCHAR), `application_url` (VARCHAR), `contact_email` (VARCHAR), `poster_id` (INTEGER FK), `status` (VARCHAR), `deadline` (TIMESTAMPTZ), `created_at` (TIMESTAMP), `updated_at` (TIMESTAMP).

📖 For comprehensive entity specifications, schema definitions, validation rules, Mermaid ER diagrams, and PostgreSQL migration DDL, see the full document:  
👉 **[Data Design Documentation](docs/ddd.md)**

---

## ⚡ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) or Docker Engine (v20+)
- [Git](https://git-scm.com/)

---

### 1. Clone the Repository

```bash
git clone https://github.com/zhevadpal-dev/Alumni.git
cd Alumni
```

---

### 2. Configure Environment Variables

Create a `.env` file in the root directory by copying the template:

```bash
cp .env.example .env
```

Default configuration values:

```env
# Server Configuration
NODE_ENV=development
PORT=5001
HOST=0.0.0.0

# PostgreSQL Database Configuration
DB_HOST=db
DB_PORT=5432
DB_USER=alumni_user
DB_PASSWORD=alumni_password
DB_NAME=alumni_db
DATABASE_URL=postgresql://alumni_user:alumni_password@db:5432/alumni_db

# Security & Authentication (JWT)
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Documentation Configuration
SWAGGER_ENABLED=true
SWAGGER_ROUTE=/api/swagger
```

---

### 3. Run with Docker Compose (Recommended) 🐳

Launch the full containerized application stack orchestrated via `docker-compose.yml`:
- **`app` Service (`alumni_app`):** Node.js backend API listening on container port `5001` and mapped to host port `5001:5001` (safely avoiding macOS AirPlay Receiver conflicts on port 5000). Features live source code volume mounting with isolated `node_modules`.
- **`db` Service (`alumni_db`):** PostgreSQL 15 Alpine database exposed on host port `5432:5432` with durable named volume `postgres_data:/var/lib/postgresql/data` ensuring data persistence across restarts.

```bash
# Build and start services in detached mode
docker compose up -d --build

# Run database migrations (creates tables and initial seeds)
docker compose exec app npm run migrate

# Run database seeder (cleans & populates default records + factory data)
docker compose exec app npm run seed

# Or run dedicated job postings seeder
docker compose exec app npm run seed:jobs

# Inspect container output and logs
docker compose logs -f
```

The application server will become reachable at `http://localhost:5001`.

The seeder automatically populates:
- **Default Core Users (5):** Said Hasan (Admin), Zeynep Naz (Alumni), Ece (Alumni), Rumeysa (Student), Ceyda (Faculty).
- **Factory-Generated Alumni Records (5+):** Realistic alumni with academic departments and graduation years.
- **Initial Announcements (5):** "Welcome to Alumni Portal", "Upcoming Career Fair", "Mentorship Program", plus factory-generated updates.
- **Initial Job Postings (12+):** Senior Backend Engineer, Full Stack Cloud Developer, ML Research Intern, DevOps Lead, Frontend UI/UX, Cybersecurity SOC Analyst, Data Platform Engineer, AI Robotics Engineer, plus factory-generated roles.
- **Initial Job Applications (6+):** Action records connecting candidate users to target job postings.

To terminate containers and tear down the network:

```bash
docker compose down
```

---

### 4. Local Development

To run the backend directly on your host machine:

```bash
# Install dependencies
npm install

# Run database migrations (requires local PostgreSQL or alumni_db running)
npm run migrate

# Run database seeder
npm run seed

# Start the server with Node
node index.js

# Or start in watch mode with Nodemon
npm run dev
```

---

## 📡 API Endpoints

### Core & Laboratory Routes

| Method | Endpoint | Description | Example Request / Output |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/swagger` | Interactive Swagger UI Documentation | Visual interactive OpenAPI playground |
| `GET` | `/api/swagger.json` | Raw OpenAPI 3.0 Specification JSON | Full API schema in JSON |
| `GET` | `/api/health` | Comprehensive system health check JSON | `{"status": "OK", "uptime": 12.34, "memory": {...}}` |
| `GET` | `/` | API ping / Workbench Landing Page | Terminal/curl: `"ok"` \| Browser: Operations Workbench & Portal |
| `GET` | `/home` & `/main` | Operations Workbench & Portal | Comprehensive workbench dashboard with live database stats & quick action modules |
| `GET` | `/about` | About & Architecture Page | Responsive system overview & tech stack documentation |
| `GET` | `/hello` | Standard greeting | `"Hello, World!"` |
| `GET` | `/hello/:name` | Parameterized greeting | `/hello/emre` -> `"Hello, Emre!"` |
| `GET` | `/sum/:num1/:num2` | Summation of two integers | `/sum/15/25` -> `40` |

### 🔐 Public Registration Endpoints (`AuthController` ➡️ `/register`)

| Method | Endpoint | Description | Example Request / Output |
| :--- | :--- | :--- | :--- |
| `GET` | `/register` | Render Alumly iOS glassmorphism Register page (`Alumni` / `Student` segmented control) | Supports optional `?role=student` query param |
| `POST` | `/register` | Register a new `alumni` or `student` account (enforces 5-rule strong password, mandatory `kvkkConsent`, scrypt hashing, auto-login via signed HTTP-only session cookie) | Body: `name`, `email`, `password`, `confirmPassword`, `role`, `department`, `graduationYear`, `kvkkConsent`, optional `company`, `jobTitle`, `linkedinUrl` |
| `GET` | `/login` | Render Alumly iOS glassmorphism Sign In page (redirects to `/` if already logged in) | Server-rendered HTML login card with show/hide password toggle |
| `POST` | `/login` | Authenticate `email` & `password` against PostgreSQL `scrypt` hash and establish signed HTTP-only session cookie | Body: `email`, `password` -> redirects to `/` or returns 200 JSON |
| `POST` / `GET` | `/logout` | Destroy signed user session cookie (`alumly_session`) and redirect to `/` | Clears `res.locals.currentUser` |
| `GET` | `/forgot-password` | Render Alumly frosted-glass Forgot Password page (`requireGuest`) | Redirects to `/` if already signed in |
| `POST` | `/forgot-password` | Generate 1-hour secure reset token, send Mailtrap email via `mailService.sendPasswordResetEmail`, and return generic confirmation | Body: `email` |
| `GET` | `/reset-password/:token` | Validate reset token & expiry and render Reset Password form (`requireGuest`) | Shows expired-link recovery state on invalid token |
| `POST` | `/reset-password/:token` | Validate token + strong password policy, hash via `crypto.scrypt`, clear reset columns, and redirect to `/login` | Body: `password`, `confirmPassword` |

### 🧭 Personal Workspace Endpoints (`WorkspaceController` ➡️ Data-Isolated by `req.session.user.id`)

| Method | Endpoint | Description | Protection |
| :--- | :--- | :--- | :--- |
| `GET` | `/my-applications` | Personalized `Your Applications` workspace strictly filtered by `user_id = req.session.user.id` with live summary KPIs and empty state | `requireAuth` |
| `GET` | `/my-jobs` | Personalized `Your Job Postings` workspace strictly filtered by `poster_id = req.session.user.id` with applicant counts and Edit/Delete actions | `requireAuth`, `requireRole('alumni', 'faculty', 'teacher', 'admin')` |
| `GET` | `/profile` | Personal profile shortcut redirecting cleanly to `/users/:id` for the logged-in user | `requireAuth` |

### 🛡️ Admin Panel Endpoints (`AdminController` ➡️ `/admin` — `Admin` Role Only)

| Method | Endpoint | Description | Protection |
| :--- | :--- | :--- | :--- |
| `GET` | `/admin` | Render unified Alumly iOS glassmorphism Admin Panel with KPIs & 4 management tabs | `requireAuth`, `requireRole('Admin')` |
| `POST` | `/admin/users/:id/role` | Update a user's role inline (`student`, `alumni`, `faculty`, `teacher`, `admin`) | `requireAuth`, `requireRole('Admin')` |
| `POST` | `/admin/users/:id/delete` | Delete a user record (blocks deleting own active Admin account) | `requireAuth`, `requireRole('Admin')` |
| `POST` | `/admin/jobs/:id/delete` | Delete a job posting from the Admin Panel | `requireAuth`, `requireRole('Admin')` |
| `POST` | `/admin/announcements` | Publish a new institutional announcement from the Admin Panel | `requireAuth`, `requireRole('Admin')` |
| `POST` | `/admin/announcements/:id/delete` | Delete an announcement from the Admin Panel | `requireAuth`, `requireRole('Admin')` |
| `POST` | `/admin/applications/:id/status` | Update a candidate application's pipeline status | `requireAuth`, `requireRole('Admin')` |
| `POST` | `/admin/applications/:id/delete` | Remove an application record | `requireAuth`, `requireRole('Admin')` |
| `POST` | `/admin/mail-test` | Send a live Mailtrap SMTP test email via `mailService.sendMail` with instant glass banner feedback | `requireAuth`, `requireRole('Admin')` |

### 🚀 REST API User Endpoints (`ApiUserController` ➡️ `/api/users`)

| Method | Endpoint | Description | Example Request / Output |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/users` | List all users (supports `role`, `department`, `search`, `limit`, `page`) | Returns JSON array of user records |
| `POST` | `/api/users` | Create new user (JSON or urlencoded) | Body: `name`, `email`, `role`, `department` |
| `GET` | `/api/users/:id` | Retrieve single user by ID | Returns JSON user record |
| `PUT` | `/api/users/:id` | Full replacement of user record | Body: `name`, `email`, `role`, etc. |
| `PATCH` | `/api/users/:id` | Partial update of specific fields | Body: fields to update (e.g. `department`) |
| `DELETE` | `/api/users/:id` | Delete user record by ID | Returns deleted user JSON |

### 🌐 Web MVC User Endpoints with View Layer (`UserController` ➡️ `/users`)

| Method | Endpoint | CRUD Role | View Layer Output | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/users` | **Read (List)** | `renderUsersList(users)` | Server-rendered HTML directory with embedded registration form |
| `POST` | `/users` | **Create** | `renderUserCreatedSuccess(user)` | Processes form submission and renders HTML success confirmation |
| `GET` | `/users/:id` | **Read (Detail)** | `renderUserProfile(user)` | Server-rendered HTML single user profile card |
| `GET` | `/users/:id/edit` | **Update (Form)** | `renderUserEditForm(user)` | Pre-populated HTML edit form for browser modification |
| `PUT` / `POST` | `/users/:id` & `/users/:id/edit` | **Update (Full)** | `renderUserUpdatedSuccess(user)` | Replaces user record and renders HTML updated view |
| `PATCH` | `/users/:id` | **Update (Partial)** | `renderUserUpdatedSuccess(user)` | Partially updates fields and renders HTML updated view |
| `DELETE` / `POST` | `/users/:id` & `/users/:id/delete` | **Delete** | `renderUserDeletedSuccess(user)` | Deletes user record and renders HTML deletion confirmation |

### 📢 REST API Announcement Endpoints (`ApiAnnouncementController` ➡️ `/api/announcements`)

| Method | Endpoint | Description | Example Request / Output |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/announcements` | List announcements (supports `category`, `search`, `author`, `limit`, `page`) | Returns JSON array of announcement records |
| `POST` | `/api/announcements` | Create new announcement (JSON or urlencoded) | Body: `title`, `content`, `author`, `category` |
| `GET` | `/api/announcements/:id` | Retrieve single announcement by ID | Returns JSON announcement record |
| `PUT` | `/api/announcements/:id` | Full / partial update of announcement record | Body: `title`, `content`, `category`, `author` |
| `PATCH` | `/api/announcements/:id` | Partial update of announcement fields | Body: fields to update |
| `DELETE` | `/api/announcements/:id` | Delete announcement by ID | Returns `204 No Content` or deleted announcement JSON |

### 🌐 Web MVC Announcement Endpoints with View Layer (`AnnouncementController` ➡️ `/announcements`)

| Method | Endpoint | CRUD Role | View Layer Output | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/announcements` | **Read (List)** | `renderList(announcements, stats)` | Responsive HTML announcement directory with stats and embedded create form |
| `GET` | `/announcements/new` | **Create (Form)** | `renderNewForm()` | Standalone HTML form for publishing a new announcement |
| `POST` | `/announcements` | **Create (Action)** | `renderCreateSuccess(announcement)` | Processes form submission and renders HTML success confirmation |
| `GET` | `/announcements/:id` | **Read (Detail)** | `renderDetail(announcement)` | Server-rendered HTML announcement detail view with metadata |
| `GET` | `/announcements/:id/edit` | **Update (Form)** | `renderEditForm(announcement)` | Pre-populated HTML edit form for browser modification |
| `POST` / `PUT` | `/announcements/:id` & `/announcements/:id/edit` | **Update (Action)** | `renderUpdateSuccess(announcement)` | Updates announcement and renders HTML updated view |
| `POST` / `DELETE` | `/announcements/:id` & `/announcements/:id/delete` | **Delete (Action)** | `renderDeleteSuccess(announcement)` | Deletes announcement and renders HTML deletion confirmation |

### 💼 REST API Job Posting Endpoints (`ApiJobController` ➡️ `/api/jobs`)

| Method | Endpoint | Description | Example Request / Output |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/jobs` | List job postings (supports `status`, `jobType`, `company`, `location`, `posterId`, `search`, `withPoster`, `limit`, `page`) | Returns JSON array of job postings |
| `POST` | `/api/jobs` | Create new job posting (validates whitelist `jobType`, `status`, URLs) | Body: `title`, `company`, `description`, `jobType`, `salaryRange`, etc. |
| `GET` | `/api/jobs/:id` | Retrieve single job posting by ID with poster details | Returns JSON job posting joined with poster user |
| `PUT` | `/api/jobs/:id` | Full replacement of job posting record | Body: `title`, `company`, `description`, etc. |
| `PATCH` | `/api/jobs/:id` | Partial update of job posting fields | Body: fields to update (e.g. `status: 'Closed'`) |
| `DELETE` | `/api/jobs/:id` | Delete job posting by ID | Returns deleted job posting JSON |

### 📝 REST API Application Endpoints (`ApiApplicationController` ➡️ `/api/applications`)

| Method | Endpoint | Description | Example Request / Output |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/applications` | List applications (supports `userId`, `jobId`, `status`, `withDetails`, `limit`, `page`) | Returns JSON array of application records |
| `POST` | `/api/applications` | Submit new job application (enforces `UNIQUE(user_id, job_id)`) | Body: `userId`, `jobId`, `coverLetter`, `resumeUrl`, `notes` |
| `GET` | `/api/applications/:id` | Retrieve application by ID with nested applicant User & JobPosting | Returns JSON application joined with candidate and job |
| `PUT` | `/api/applications/:id` | Full update of application record | Body: `status`, `coverLetter`, `resumeUrl`, `notes` |
| `PATCH` | `/api/applications/:id` | Partial update (e.g. status transition to `Under Review`, `Accepted`) | Body: `status`, `notes` |
| `DELETE` | `/api/applications/:id` | Delete / withdraw job application by ID | Returns deleted application JSON |

### 🌐 Web MVC Job Posting Endpoints with View Layer (`JobController` ➡️ `/jobs`)

| Method | Endpoint | CRUD Role | View Layer Output | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/jobs` | **Read (List)** | `renderList(jobs, stats, filter, users)` | Responsive HTML job board with metrics, search filter, and quick-post form |
| `GET` | `/jobs/new` | **Create (Form)** | `renderNewForm(users)` | Standalone HTML form for publishing a new career opportunity |
| `POST` | `/jobs` | **Create (Action)** | Redirect `/jobs?status=created` | Processes job creation and redirects with flash notification |
| `GET` | `/jobs/:id` | **Read (Detail)** | `renderDetail(job, applications, users)` | Single job overview with embedded candidate application form & received applications list |
| `GET` | `/jobs/:id/edit` | **Update (Form)** | `renderEditForm(job, users)` | Pre-populated HTML form for editing job posting |
| `POST` / `PUT` | `/jobs/:id` & `/jobs/:id/edit` | **Update (Action)** | Redirect `/jobs/:id?status=updated` | Updates job posting details in PostgreSQL and redirects to detail view |
| `POST` / `DELETE` | `/jobs/:id` & `/jobs/:id/delete` | **Delete (Action)** | Redirect `/jobs?status=deleted` | Deletes job posting from PostgreSQL and redirects to job board |
| `POST` | `/jobs/:id/apply` | **Apply (Action)** | Redirect `/jobs/:id?status=applied` | Submits candidate application directly from the job detail view |

### 🌐 Web MVC Application Tracking Endpoints with View Layer (`ApplicationController` ➡️ `/applications`)

| Method | Endpoint | CRUD Role | View Layer Output | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/applications` | **Read (List)** | `renderList(applications, stats, filter, jobs, users)` | Application tracking dashboard with metrics, review filters, and registration form |
| `POST` | `/applications` | **Create (Action)** | Redirect `/applications?status=created` | Registers candidate application directly in PostgreSQL |
| `GET` | `/applications/:id` | **Read (Detail)** | `renderDetail(application)` | Candidate dossier with profile, cover letter, resume, and review workflow panel |
| `POST` / `PUT` | `/applications/:id/status` | **Update (Status)** | Redirect `/applications/:id?status=updated` | Advances review status (`Under Review`, `Shortlisted`, `Interview Scheduled`, `Accepted`, etc.) |
| `POST` / `DELETE` | `/applications/:id` & `/applications/:id/delete` | **Delete (Action)** | Redirect `/applications?status=deleted` | Withdraws or removes candidate application record from PostgreSQL |

### 🔗 Domain Relational Endpoints (Direct Sub-Resources)

| Method | Endpoint | Association Type | Description | Output |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/users/:id/announcements` | **1-to-Many** | Retrieve all announcements authored by user `:id` | JSON array of announcements |
| `GET` | `/api/users/:id/jobs` | **1-to-Many** | Retrieve all job postings created by user `:id` | JSON array of job postings |
| `GET` | `/api/users/:id/applications` | **1-to-Many** | Retrieve all job applications submitted by candidate `:id` | JSON array of applications with job info |
| `GET` | `/api/users/:id/applied-jobs` | **Many-to-Many** | Retrieve all job postings that user `:id` applied to | JSON array of applied job postings |
| `GET` | `/api/users/:id/relations` | **Full Composite** | Retrieve user with eager-loaded announcements, jobs, applications | JSON user object with nested collections |
| `GET` | `/api/announcements/:id/author` | **Belongs-To** | Retrieve author User profile for announcement `:id` | JSON author user object |
| `GET` | `/api/jobs/:id/poster` | **Belongs-To** | Retrieve poster User profile for job posting `:id` | JSON poster user object |
| `GET` | `/api/jobs/:id/applications` | **1-to-Many** | Retrieve all applications submitted for job posting `:id` | JSON array of applications with candidate info |
| `GET` | `/api/jobs/:id/applicants` | **Many-to-Many** | Retrieve all candidate Users who applied for job posting `:id` | JSON array of applicant user profiles |
| `POST` | `/api/jobs/:id/apply` | **Action Creation** | Submit application directly for job posting `:id` | Body: `userId`, `coverLetter`, `resumeUrl`, `notes` |

### ⚠️ Invalid Request Test Suite (Negative Testing & Error Handling)

Pre-configured in `alumni-api.postman_collection.json` and `Alumni Tracking System API/` to test input validation, business constraints, and error handling:

| Scenario / Test Name | Method | Endpoint | Payload / Condition | Expected Status | Error Response Message |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Get User by Invalid ID** | `GET` | `/api/users/not-an-integer` | Non-integer ID in path | `400 Bad Request` | `User ID must be a valid integer.` |
| **Get Non-Existent User** | `GET` | `/api/users/999999` | Non-existent user ID | `404 Not Found` | `User with ID 999999 not found.` |
| **Create User Missing Required Fields** | `POST` | `/api/users` | `{}` (missing `name`, `email`) | `400 Bad Request` | `Name and email are required fields.` |
| **Create User Duplicate Email** | `POST` | `/api/users` | Existing email (`said@example.com`) | `409 Conflict` | `A user with this email already exists.` |
| **Create User Invalid Role** | `POST` | `/api/users` | `role: "superadmin"` | `400 Bad Request` | `Field "role" must be one of: alumni, student, faculty, teacher, admin.` |
| **Update User Missing Fields (PUT)** | `PUT` | `/api/users/1` | `{}` (missing required PUT fields) | `400 Bad Request` | `PUT request requires both name and email for full update.` |
| **Get Announcement by Invalid ID** | `GET` | `/api/announcements/not-an-integer` | Non-integer ID in path | `400 Bad Request` | `Announcement ID must be a valid integer.` |
| **Get Non-Existent Announcement** | `GET` | `/api/announcements/999999` | Non-existent announcement ID | `404 Not Found` | `Announcement with ID 999999 not found.` |
| **Create Announcement Missing Fields** | `POST` | `/api/announcements` | `{}` (missing `title`, `content`) | `400 Bad Request` | `Fields "title" and "content" are required.` |
| **Create Job Missing Fields** | `POST` | `/api/jobs` | `{}` (missing `title` or `company`) | `400 Bad Request` | `Field "title" is required...; Field "company" is required...` |
| **Create Job Title Exceeds 120 Chars** | `POST` | `/api/jobs` | `title` with 121+ characters | `400 Bad Request` | `Field "title" exceeds maximum length of 120 characters.` |
| **Create Job Invalid JobType** | `POST` | `/api/jobs` | `jobType: "InvalidJobType"` | `400 Bad Request` | `Invalid jobType "InvalidJobType". Allowed values: Full-Time, Part-Time, Contract, Internship, Remote.` |
| **Create Job Invalid URL** | `POST` | `/api/jobs` | `applicationUrl: "ftp://bad-url"` | `400 Bad Request` | `Field "applicationUrl" must start with http:// or https://.` |
| **Submit Application Missing Fields** | `POST` | `/api/applications` | `{}` (missing `userId`, `jobId`) | `400 Bad Request` | `Field "userId" is required...; Field "jobId" is required...` |
| **Submit Application Non-Existent Reference** | `POST` | `/api/applications` | Non-existent `userId: 999999, jobId: 999999` | `404 Not Found` | `Referenced user or job posting does not exist.` |
| **Submit Duplicate Application** | `POST` | `/api/applications` | User already applied to job (`userId: 3, jobId: 14`) | `409 Conflict` | `User #3 has already submitted an application for Job #14.` |
| **Unmatched API Route (404 Guardian)** | `GET` | `/api/nonexistent` | Non-existent endpoint under `/api/*` | `404 Not Found` | `{ "status": "error", "message": "Route not found", "path": "..." }` |
| **Unmatched Web Route (404 Guardian)** | `GET` | `/nonexistent` | Non-existent web browser path | `404 Not Found` | Rendered `404.html` with Return to Homepage button |
| **Malformed JSON Payload** | `POST` | `/api/users` | Malformed JSON syntax (`{ invalid`) | `400 Bad Request` | `{ "status": "error", "message": "Expected property name..." }` |
| **Unhandled Server Error (5xx Guardian)** | `GET` | `/api/*` | Uncaught runtime exception or DB crash | `500 Internal Server Error` | `{ "status": "error", "message": "Internal Server Error" }` + logged to `logs/error.logs` |

### Planned Future Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user profile with password hashing |
| `POST` | `/api/auth/login` | Authenticate user and issue JWT bearer token |
| `GET` | `/api/alumni` | Search and filter verified graduate records |
| `GET` | `/api/alumni/:id` | Retrieve comprehensive verified alumni dossier |

---

## 🔐 Authentication & Authorization

**Alumly** implements a production-ready, defense-in-depth authentication and Role-Based Access Control (RBAC) architecture across both server-rendered HTML views and JSON API endpoints, aligned with `ddd.md`.

### Authentication Flow

- **Account Registration (`GET /register`, `POST /register`):**
  - Renders the Alumly iOS glassmorphism registration page (protected by `requireGuest` so already signed-in users are redirected to `/`).
  - **Password Hashing (`src/utils/password.js`):** Uses Node.js's built-in memory-hard **`crypto.scrypt`** algorithm with a per-user random 16-byte salt (`scrypt$<saltHex>$<hashHex>`) and constant-time comparison (`crypto.timingSafeEqual`).
  - **Strong Password Policy:** Enforced both in real time via a live 5-rule UI checklist and strictly on the server in `UserModel.register`:
    1. Minimum **8 characters**
    2. At least **1 uppercase letter** (`A-Z`)
    3. At least **1 lowercase letter** (`a-z`)
    4. At least **1 numeric digit** (`0-9`)
    5. At least **1 special character** (`!@#$%^&*`, etc.)
  - **Mandatory KVKK / Personal Data Protection Consent:** Users must review and accept the KVKK privacy notice (presented in an interactive frosted-glass modal) before account creation. Both the frontend form and backend validator reject submissions without explicit consent (`kvkkConsent`), storing consent status and timestamp in PostgreSQL (`kvkk_accepted`, `kvkk_accepted_at`).
  - **Automatic Login:** Upon successful registration, `req.loginUser(newUser)` immediately issues a signed session cookie so the new member is signed in and recognized across all pages.
- **Sign In (`GET /login`, `POST /login`):**
  - Validates email and password against the stored `scrypt` hash in PostgreSQL via `UserModel.authenticate`.
  - Returns a generic `"Invalid email or password"` error on failure to prevent account enumeration, while preserving the entered email address.
  - Supports safe internal `next` return URLs so visitors redirected from protected pages land back where they intended to go.
- **Session Management (`src/middlewares/session.js`):**
  - Persists user sessions in a tamper-proof, **HMAC-SHA256 signed HTTP-only cookie** (`alumly_session`, `SameSite=Lax`, 7-day expiry) backed by `SESSION_SECRET`.
  - Uses Node.js `AsyncLocalStorage` to expose the active user and dynamic navigation state (`res.locals.currentUser`, `res.locals.navItems`) globally across all controllers and views.
  - Synchronizes the user's current role directly from PostgreSQL on each request so role promotions/demotions take effect immediately without stale session cookies.
- **Sign Out (`POST /logout`, `GET /logout`):**
  - Clears the `alumly_session` cookie cleanly (`req.logoutUser()`) and redirects to `/`. In the UI, the `Log Out` action lives inside the user's own profile card (`/users/:id` or `/profile`), keeping the top-right header pill focused on direct profile navigation.

### Auth Middleware (`src/middlewares/authMiddleware.js`)

| Middleware | Responsibility | Unauthorized / Unauthenticated Behavior |
| :--- | :--- | :--- |
| **`attachCurrentUser`** | Global middleware that attaches `req.session.user` to `res.locals.currentUser` on every incoming request so all templates share consistent auth state. | Sets `res.locals.currentUser = null` for guests. |
| **`requireAuth`** | Guards private routes and personal workspaces that require an active signed-in session. | Web: `302` redirect to `/login?msg=...&next=...`<br>API/JSON: `401 Unauthorized` JSON. |
| **`requireGuest`** | Restricts `/login` and `/register` to unauthenticated visitors only. | Web: `302` redirect to `/`<br>API/JSON: `403 Forbidden` JSON. |
| **`requireRole(...allowedRoles)`** | Case-insensitive RBAC guard factory restricting routes to specific roles (e.g., `requireRole('admin')` or `requireRole('alumni', 'faculty', 'teacher', 'admin')`). | Unauthenticated: delegates to `requireAuth`.<br>Wrong role: `403` Alumly glass Access Denied page (web) or `403` JSON (API). |
| **`requireOwnerOrAdmin`** | Protects sensitive profile mutations (`/users/:id/edit`, `/users/:id/delete`, `PUT`/`PATCH`/`DELETE /users/:id`) so users can only modify their own profile unless they are an `Admin`. | `403` Alumly glass Access Denied page (web) or `403` JSON (API). |

### Role-Based Access Control (RBAC) & Dynamic Navigation

Navigation menus are computed centrally per request in `src/middlewares/navMiddleware.js` and rendered automatically by the unified 3-column CSS Grid header (`renderSharedHeader()` in `src/views/styles.js`):

| Role | Accessible Routes & Capabilities | Personal / Role Workspaces | Dynamic Navigation Menu |
| :--- | :--- | :--- | :--- |
| **Guest** *(Logged Out)* | Public landing page (`/`), About (`/about`), read-only Job Board (`/jobs`, `/jobs/:id`), Announcements (`/announcements`), Sign In (`/login`), Register (`/register`), and Swagger API Docs (`/api/swagger`). | None (private routes redirect to `/login`) | `Home`, `Job Board`, `Announcements`, `About` *(+ `Sign In` / `Join Alumly`)* |
| **Student** | All public pages + Alumni Directory (`/users`, `/users/:id`), apply to jobs (`POST /jobs/:id/apply`), edit own profile (`/users/:id/edit`). Blocked (`403`) from posting jobs, `/my-jobs`, and `/admin`. | `/my-applications` *(strictly filtered by `user_id = req.session.user.id`)*<br>`/profile` *(redirects to `/users/:id`)* | `Home`, `Alumni Directory`, `Job Board`, `My Applications`, `Announcements` |
| **Alumni** *(+ Faculty / Teacher)* | All Student capabilities + create, edit, and delete job postings (`/jobs/new`, `/jobs/:id/edit`, `POST /jobs/:id/delete`) with automatic `poster_id` ownership assignment. Blocked (`403`) from `/admin`. | `/my-jobs` *(strictly filtered by `poster_id = req.session.user.id` with applicant counts)*<br>`/my-applications`, `/profile` | `Home`, `Alumni Directory`, `Job Board`, `My Jobs`, `Announcements` |
| **Admin** | Unrestricted platform access: full user & role management, job moderation, institutional announcement publishing, application status management, and all personal workspaces. | `/admin` *(unified KPI & 4-tab CRUD dashboard)*<br>`/applications`, `/my-jobs`, `/my-applications`, `/profile` | `Home`, `Alumni Directory`, `Job Board`, `Applications`, `Announcements`, `Admin Panel` |

### Security Notes

- **Public Registration Role Restriction:** `POST /register` strictly whitelists `student` and `alumni` roles only. Any attempt to self-register as `admin`, `faculty`, or `teacher` is rejected at the backend model layer (`UserModel.register`).
- **Database-Controlled Admin Assignment:** `Admin` privileges cannot be acquired through public registration; they are assigned directly via PostgreSQL migration/seed scripts (e.g., `src/migrations/005_promote_primary_admin.sql`) or promoted by an existing `Admin` inside `/admin`.
- **Self-Lockout Protection:** Inside `/admin`, an authenticated administrator cannot demote or delete their own active Admin account.
- **Data Isolation:** Personal workspaces (`/my-applications` and `/my-jobs`) derive ownership strictly from the verified server-side session (`req.session.user.id`) rather than trusting client-supplied user IDs.

---

## 🔒 Security & Architecture Standards

- **Modular Separation of Concerns:** Application configuration (`src/app.js`), route handlers (`src/routes/`), and process listeners (`index.js`) are decoupled for testability and maintainability.
- **Input Validation:** Route parameters and body payloads are parsed and validated to prevent type errors.
- **Environment Isolation:** Sensitive credentials, connection strings, and tokens remain isolated in `.env` files and excluded from source control.
- **Request Lifecycle Logging:** Global middleware (`src/middlewares/logger.js`) intercepts all incoming HTTP requests to compute real-time execution duration and output clean standardized log entries (`[time] [method] [route] [res.type] [duration]`).
- **404 Route Guardian:** Dual-mode fallback middleware (`src/middlewares/guardian404.js`) catches all unmatched HTTP requests across any method and path: returning a structured JSON 404 response for API endpoints (`/api/*`), and serving a polished, responsive generic 404 HTML Error Page (`src/views/404.html`) for browser and web requests.
- **5xx Guardian Middleware (Global Error Handler):** 4-parameter error handler (`src/middlewares/guardian5xx.js`) intercepts all unhandled errors, logs detailed stack traces to `console.error` for terminal debugging, persists error records to `logs/error.logs`, and returns a structured JSON 500 response (`{ "status": "error", "message": "Internal Server Error" }`), eliminating raw HTML stack trace leakage.
- **Async Handler Wrapper:** Standard wrapper (`src/middlewares/asyncHandler.js`) wraps asynchronous controllers and routers to ensure unhandled promise rejections are automatically forwarded to `next(err)`.
- **Persistent Error Logging:** Asynchronous file logging writes captured error details to `logs/error.logs`, while `.gitignore` prevents sensitive diagnostic traces from being pushed to GitHub.
- **Cross-Origin Resource Sharing (CORS):** Pre-configured middleware permits secure integration with external web clients and SPAs.

---

## 🛡️ Observability, Middleware Pipeline & Error Handling

The application features a defense-in-depth middleware pipeline governing request observation, routing boundaries, and runtime fault tolerance:

```text
Incoming HTTP Request
         │
         ▼
┌─────────────────────────────────────────────────────────────┐
│ 1. Request Logger (src/middlewares/logger.js)               │
│    - Captures high-res start timestamp                      │
│    - On response finish: outputs [time] [method] [path] ... │
└────────┬────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Core Body Parsers & CORS Middleware                      │
│    - express.json(), express.urlencoded(), multipart parser │
└────────┬────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Application Routers (src/routes/)                        │
│    - All async handlers wrapped via asyncHandler.js         │
│    - Successful requests return 200/201/204                 │
└────────┬────────────────────────────────────────────────────┘
         │
         ├─────────────────────────────────────────┐
         │ (Route Unmatched)                       │ (Unhandled Exception)
         ▼                                         ▼
┌──────────────────────────────────────┐  ┌──────────────────────────────────────┐
│ 4. 404 Route Guardian                │  │ 5. 5xx Global Error Handler          │
│    (src/middlewares/guardian404.js)  │  │    (src/middlewares/guardian5xx.js)  │
│                                      │  │                                      │
│  - If path is /api/*:                │  │  - Logs stack trace to console.error │
│    Returns JSON 404 error object     │  │  - Appends to logs/error.logs        │
│                                      │  │  - Returns JSON 500 error object:    │
│  - If Web / Browser path:            │  │    {"status":"error",                │
│    Renders src/views/404.html page   │  │     "message":"Internal Server Error"}│
│    with "Return to Homepage" link    │  │  - Eliminates raw HTML stack leaks   │
└──────────────────────────────────────┘  └──────────────────────────────────────┘
```

### 1. Global Request Duration Telemetry (`logger.js`)
- **Hook:** Intercepts every incoming request before controller dispatch.
- **Duration Calculation:** Measures elapsed milliseconds upon `res.on('finish')`.
- **Output:** Standard single-line terminal log:
  ```text
  15:37:42 GET /users 200 11ms
  15:37:42 GET /api/users 200 1ms
  15:37:42 GET /api/does-not-exist 404 0ms
  15:37:42 GET /does-not-exist 404 1ms
  ```

### 2. Dual-Mode 404 Route Guardian (`guardian404.js` & `404.html`)
- **API Guard:** When requests targeting `/api/*` (or specifying `Accept: application/json`) miss all defined routes, returns structured JSON:
  ```json
  {
    "status": "error",
    "message": "Route not found",
    "path": "/api/nonexistent",
    "method": "GET"
  }
  ```
- **Web Browser Guard:** For UI / browser requests, renders [`src/views/404.html`](src/views/404.html) with HTTP status `404`, featuring a clean card layout, responsive design, polite error message, and a primary **"Return to Homepage"** button.

### 3. 5xx Guardian & Asynchronous Error Handling (`guardian5xx.js` & `asyncHandler.js`)
- Standard Express 4-parameter signature: `(err, req, res, next)`.
- Traps parser failures, unhandled exceptions, database timeouts, and async promise rejections.
- Returns clean JSON `500 Internal Server Error`, ensuring sensitive internal stack traces are never exposed to clients.
- Every async controller is protected via `asyncHandler(fn)`, safely piping any uncaught rejection into Express's error chain.

### 4. File-Based Persistent Error Logging (`logs/error.logs`)
- Automatically captures full error forensics on every captured fault:
  ```text
  [2026-11-11T15:30:45.617Z] [STATUS 500] GET /api/test-crash
  Message: Database connection failed unexpectedly
  Stack Trace:
  Error: Database connection failed unexpectedly
      at /usr/src/app/src/routes/healthRoutes.js:16:9
  --------------------------------------------------------------------------------
  ```
- Self-initializing: automatically creates the `logs/` directory if absent.
- Securely isolated: `.gitignore` explicitly prevents `logs/` and `*.logs` from ever being pushed to version control.


---

## 📋 Route Development & Documentation Workflow

Whenever a new route or endpoint is defined in this project, the following protocol is strictly enforced:
1. **Implementation:** Define the route logic in `src/routes/`.
2. **Swagger Documentation:** Document the path, parameters, request body, and response schemas in `src/docs/swaggerSpec.js` so it automatically appears in the interactive UI at `/api/swagger`.
3. **README Synchronization:** Add the endpoint to the **API Endpoints** table in `README.md`.
4. **Postman Collections:** Update both `alumni-api.postman_collection.json` and `Alumni Tracking System API/` with pre-configured requests.
5. **Live Server Reload:** Restart the running container (`docker compose restart app`).
6. **Git Version Control:** Automatically stage all changes, write a descriptive commit message, and push directly to `origin main`.

---

<a id="brand-identity"></a>
## 🎨 Brand Identity & Design System

The visual design system, official typography standards, color tokens, and tone of voice guidelines for **Alumly** are formally specified across two dedicated specifications:

👉 **Brand Identity & Philosophy:** [Brand Guidelines (brand.md)](./brand.md)  
👉 **Master Design System & UI Specification:** [Design System (design.md)](./design.md)

### Design System Architecture (iOS Glassmorphism & Editorial Network):
- **🌅 Seamless Ambient Canvas:** Full-viewport fixed ambient peach-to-pink gradient canvas (`#FF9A76` → `#FFFFFF` → `#FF528B`).
- **🪟 iOS Glassmorphism Surfaces:** Translucent frosted-glass cards, tables, and form containers (`backdrop-filter: blur(16px)`), crisp hairline borders (`1px solid rgba(255, 255, 255, 0.65)`), and zero heavy drop-shadows.
- **🧭 3-Column Symmetrical Header:** Full-width CSS Grid (`1fr auto 1fr`) with the Alumly brand mark flush left, floating frosted-glass nav pill centered, and an empty right-aligned action spacer to mathematically preserve dead-center pill alignment.
- **🖋️ Editorial Typography & Ink Black CTAs:** High-contrast serif headlines (`Source Serif 4`) paired with clean UI sans (`Inter`) and dominant Ink Black (`#16191c`) pill-shaped CTA buttons.
- **📝 Generous Rounded Form Controls:** `16px` rounded frosted-glass input fields with subtle `12px` muted captions for effortless user submissions.

---

## 🤝 Contributing

1. Fork this repository.
2. Create a dedicated feature branch:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. Commit your changes:
   ```bash
   git commit -m "feat: implement amazing feature"
   ```
4. Push to your branch:
   ```bash
   git push origin feature/amazing-feature
   ```
5. Open a **Pull Request** on GitHub.

---

## 📄 License

This project is licensed under the [MIT](LICENSE) License.