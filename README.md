# 💼 Portfolio CMS — Portfolio Management System

A full-stack **Portfolio Management System** built with **Node.js**, **Express.js**, **MongoDB**, **EJS**, and **Multer**. It gives you a password-protected admin panel to manage your projects, skills, and profile/about info — and a public-facing portfolio site that renders all of it live, with a distinctive "developer terminal" visual theme.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=flat&logo=ejs&logoColor=black)

---

## 📌 Problem Definition

Most developers either hard-code their portfolio's project list directly into their HTML/JS (meaning every new project requires a code change and redeploy), or they use a third-party portfolio builder with limited customization. **Portfolio CMS** solves this by separating content from presentation:

- A **public site** (`/`) renders your name, bio, skills, and projects — fully data-driven from MongoDB.
- A **private admin panel** (`/admin`) lets you add, edit, and delete projects and skills, and update your profile, all through simple forms — no code changes needed to update your portfolio's content.

This is a portfolio/learning project demonstrating a real-world Express + MongoDB CRUD application with authentication, file uploads, and a custom-designed front end.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Public portfolio page** | Hero, about, skills (grouped, with proficiency bars), and a project grid — all pulled live from MongoDB |
| **Project detail pages** | Each project gets its own shareable URL with full description, tech stack, and links |
| **Admin authentication** | Simple session-based login gate (`/admin/login`) protecting all CMS routes |
| **Project CRUD** | Add/edit/delete projects with cover image upload, tech stack tags, live/repo links, "featured" flag, and custom display order |
| **Skill CRUD** | Add, inline-edit, and delete skills, grouped by category, each with a 0–100 proficiency value |
| **Profile editor** | Edit name, tagline, bio, contact info, social links, résumé link, and profile photo — all from one form |
| **Image uploads** | Handled via Multer with file-type validation and a 5MB limit; old files are deleted automatically on replace/delete |
| **Flash messages** | Success/error feedback after every admin action |

---

## 🗂️ Folder Structure

```
portfolio-management/
├── config/
│   ├── db.js                   # MongoDB connection (Mongoose)
│   └── multerConfig.js         # Multer disk storage + file validation
├── middleware/
│   └── auth.js                 # requireAdmin / redirectIfAdmin session guards
├── controllers/
│   ├── siteController.js       # Public homepage + project detail page
│   ├── authController.js       # Admin login / logout
│   └── adminController.js      # All admin CRUD logic (projects, skills, profile)
├── models/
│   ├── Project.js
│   ├── Skill.js
│   └── Profile.js              # Singleton document for "about me" info
├── routes/
│   ├── siteRoutes.js
│   ├── authRoutes.js
│   └── adminRoutes.js          # All routes protected by requireAdmin
├── views/
│   ├── layout.ejs              # Admin layout (wraps admin/* views)
│   ├── 404.ejs
│   ├── partials/
│   │   ├── admin-nav.ejs
│   │   └── flash.ejs
│   ├── admin/
│   │   ├── login.ejs
│   │   ├── dashboard.ejs
│   │   ├── projects-list.ejs
│   │   ├── project-form.ejs    # shared add/edit form
│   │   ├── skills-list.ejs
│   │   └── profile-form.ejs
│   └── public/
│       ├── home.ejs            # standalone — public portfolio page
│       └── project-details.ejs # standalone — public project page
├── public/
│   ├── css/admin.css           # admin panel stylesheet
│   └── uploads/                # uploaded images (gitignored)
├── server.js
├── package.json
├── .env.example
└── README.md
```

> **Note:** Public-facing views (`views/public/*`) render standalone (`layout: false`) with their own embedded `<style>`, since they use a completely different visual design from the admin panel. Admin views share `views/layout.ejs`.

---

## 🧬 MongoDB Schemas

**`projects` collection**
```js
{
  title:       String,    // required
  description: String,    // required
  techStack:   [String],  // e.g. ["React", "Node.js", "MongoDB"]
  category:    String,    // e.g. "Web App"
  liveUrl:     String,
  repoUrl:     String,
  featured:    Boolean,
  image:       String,    // /uploads/...
  order:       Number,    // controls display order on the public page
  createdAt / updatedAt   // auto (timestamps)
}
```

**`skills` collection**
```js
{
  name:        String,   // required
  category:    String,   // e.g. "Frontend", "Backend", "Tools"
  proficiency: Number,   // 0-100
  order:       Number
}
```

**`profiles` collection** (singleton — only one document is ever created)
```js
{
  name: String, tagline: String, bio: String,
  email: String, location: String,
  github: String, linkedin: String, twitter: String,
  resumeUrl: String, avatar: String  // /uploads/...
}
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, or a MongoDB Atlas connection string

### Installation

```bash
git clone https://github.com/<your-username>/portfolio-management.git
cd portfolio-management

npm install

cp .env.example .env
# edit .env: set MONGO_URI, and choose your own ADMIN_USERNAME / ADMIN_PASSWORD

npm run dev   # nodemon, live reload
# or
npm start
```

- Public portfolio: **http://localhost:3000**
- Admin login: **http://localhost:3000/admin/login**

On first login, go to **Profile** and fill in your real name/bio/links, then add your projects and skills from the admin panel — the public page updates instantly.

---

## 🛣️ Routes Reference

| Method | Route | Description |
|---|---|---|
| GET | `/` | Public portfolio homepage |
| GET | `/projects/:id` | Public single-project page |
| GET / POST | `/admin/login` | Admin login form / submit |
| POST | `/admin/logout` | Log out |
| GET | `/admin/dashboard` | Admin overview + stats |
| GET | `/admin/projects` | List all projects (admin) |
| GET | `/admin/projects/add` | Add-project form |
| POST | `/admin/projects` | Create project |
| GET | `/admin/projects/:id/edit` | Edit-project form |
| PUT | `/admin/projects/:id` | Update project |
| DELETE | `/admin/projects/:id` | Delete project |
| GET | `/admin/skills` | List + add skills |
| POST | `/admin/skills` | Create skill |
| PUT | `/admin/skills/:id` | Update skill |
| DELETE | `/admin/skills/:id` | Delete skill |
| GET | `/admin/profile` | Profile editor |
| PUT | `/admin/profile` | Update profile |

All `/admin/*` routes except `/admin/login` require an active admin session (`middleware/auth.js`).

---

## 🧰 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Templating:** EJS + `express-ejs-layouts` (admin panel only — public pages are standalone)
- **File Uploads:** Multer
- **Auth:** `express-session` (simple credential check against `.env` values — no separate user model, since this is a single-owner portfolio)
- **UX helpers:** `method-override`, `connect-flash`
- **Dev tooling:** Nodemon

---

## 🔐 A note on the admin login

This project intentionally skips a full user-accounts system (signup, password hashing, etc.) since a personal portfolio has exactly one owner. Credentials are a single username/password pair set in `.env`. If you want to harden this for production, consider:
- Hashing the password with `bcrypt` instead of a plaintext `.env` comparison
- Adding rate limiting on `/admin/login`
- Using `httpOnly`/`secure` cookies and a persistent session store (e.g. `connect-mongo`) instead of the default in-memory store

---

## 📸 Screenshots

> Add screenshots here after running the app locally, e.g.:
> - `screenshots/public-home.png` — Public portfolio homepage
> - `screenshots/project-detail.png` — Single project page
> - `screenshots/admin-dashboard.png` — Admin dashboard
> - `screenshots/admin-projects.png` — Project management table

---

## 🧠 What This Project Demonstrates

- A clean **MVC** structure for a multi-model Express app (Project, Skill, Profile)
- **Session-based authentication** protecting a set of routes via middleware
- Full **CRUD** across multiple collections, including an inline-editable table (skills) and a singleton document pattern (profile)
- **File uploads** with Multer, including cleanup of replaced/deleted files
- Serving **two distinct front-end experiences** (admin CMS vs. public site) from one Express app
- A fully custom, non-templated **front-end design** for the public-facing page

---

## 📄 License

This project is open-sourced for educational and portfolio purposes under the MIT License.
