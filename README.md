# VON ARVIN L. FUENTES — Personal Portfolio Website

A modern, editorial-inspired personal portfolio website built for **VON ARVIN L. FUENTES** using **Python**, **Django 5.0.4**, **SQLite** (local development), **PostgreSQL** (production-ready via `DATABASE_URL`), **HTML5**, **CSS3**, and **Vanilla JavaScript**.

Designed with a bold **Electric Blue (`#2563EB`)**, **Pure White (`#FFFFFF`)**, and **Jet Black (`#000000`)** visual identity, pairing **Playfair Display** editorial headings with **Poppins** UI typography.

---

## Website Features

- **Floating Minimalist Navigation**: Translucent glassmorphism pill navbar with active section scroll-spy, smooth scrolling, and an accessible slide-over mobile drawer.
- **Full-Screen Editorial Hero (`#home`)**: Asymmetrical light/dark split canvas, oversized Playfair Display name, framed personal portrait with electric-blue geometric accents, and floating glassmorphism interest labels.
- **Introduction — Get To Know Me (`#intro`)**: Magazine-style asymmetrical portrait and oversized quotation typography.
- **About Me — My Life as a Student (`#about`)**: High-contrast jet-black split-screen editorial layout with floating attribute labels and structured student journey narrative.
- **Beyond The Classroom — Hobbies Gallery (`#hobbies`)**: Asymmetrical 12-column editorial magazine gallery showcasing Jogging, Fish Keeping, Dancing, Badminton, and Basketball with full-bleed photography and subtle zoom interactions.
- **Project Overview (`#work`)**: Interactive responsive preview switcher (Desktop / Tablet / Mobile) with overlapping dark, white, and electric-blue editorial information panels.
- **Toolkit (`#toolkit`)**: Clean Design Tools (Figma, Photoshop, Video Editing) and Development Tools (Django, JavaScript, HTML, CSS) panels with recognizable vector logos.
- **Django-Powered Contact Form (`#contact`)**: Server-side validated, CSRF-protected contact form persisted to the `ContactMessage` database model, enhanced with smooth AJAX submission and graceful standard POST fallback.
- **Vercel Serverless Ready**: Configured with `vercel.json`, WhiteNoise static file serving, `dj-database-url` external PostgreSQL support, and environment-variable-driven security settings.

---

## Technology Stack

- **Backend**: Python 3.12, Django 5.0.4
- **Database**: SQLite (local development), PostgreSQL via `DATABASE_URL` (production)
- **Static Files**: WhiteNoise 6.6.0
- **Frontend**: Semantic HTML5, Modern CSS3 (Grid, Flexbox, Custom Properties, Glassmorphism), Vanilla JavaScript (zero frontend frameworks)
- **Typography**: Google Fonts — *Playfair Display* & *Poppins*

---

## Folder Structure

```text
VonArvin_Portfolio/
├── manage.py
├── requirements.txt
├── vercel.json
├── .env.example
├── .gitignore
├── README.md
├── vonarvin_site/
│   ├── __init__.py
│   ├── settings.py          # Local SQLite + Production PostgreSQL & WhiteNoise config
│   ├── urls.py              # Root URL routing
│   ├── wsgi.py              # WSGI + Vercel `app` entry point
│   └── asgi.py
├── portfolio/
│   ├── __init__.py
│   ├── admin.py             # Django Admin registration for ContactMessage
│   ├── apps.py
│   ├── forms.py             # Server-side validated ContactForm
│   ├── models.py            # ContactMessage database model
│   ├── tests.py             # Automated unit & form submission tests
│   ├── urls.py              # App URL routing
│   ├── views.py             # Home view + AJAX/standard contact form handling
│   └── migrations/
│       ├── __init__.py
│       └── 0001_initial.py
├── templates/
│   ├── base.html
│   └── portfolio/
│       ├── index.html
│       └── partials/
│           ├── navbar.html
│           └── footer.html
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        ├── von-arvin-portrait.jpg
        ├── about-student.jpg
        ├── hobby-jogging.jpg
        ├── hobby-fishkeeping.jpg
        ├── hobby-dancing.jpg
        ├── hobby-badminton.jpg
        └── hobby-basketball.jpg
```

---

## Local Development Setup

### 1. Open Terminal and Navigate to the Project Folder

```bash
cd ~/Downloads/VonArvin_Portfolio
```

### 2. Create and Activate a Virtual Environment (Python 3.10+ Required for Django 5.0.4)

```bash
python3.12 -m venv .venv
source .venv/bin/activate
```

*(If `python3 --version` on your machine is already 3.10+, you can use `python3 -m venv .venv`.)*

### 3. Install Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Configure Local Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

For local development, leave `DEBUG=True` and `DATABASE_URL=` blank so Django uses local SQLite (`db.sqlite3`).

### 5. Run Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 6. Create an Administrator Account (Optional — to view contact messages in Django Admin)

```bash
python manage.py createsuperuser
```

### 7. Collect Static Assets (Optional Locally, Required for Production)

```bash
python manage.py collectstatic --noinput
```

### 8. Start the Local Development Server

```bash
python manage.py runserver
```

Visit **http://127.0.0.1:8000/** in your browser.
To inspect submitted contact messages, open **http://127.0.0.1:8000/admin/** and log in with your superuser credentials.

### 9. Run Automated Tests

```bash
python manage.py test
```

---

## Deploying to Vercel (Step-by-Step)

> **Important Database Note**: Vercel runs Python in a read-only, ephemeral serverless filesystem. Never use SQLite in production on Vercel — always connect an external PostgreSQL database (such as **Neon**, **Supabase**, **Railway**, or **Vercel Postgres**) via the `DATABASE_URL` environment variable.

### Step 1: Prepare the Project for Deployment

Ensure your local project has no uncommitted secrets (`.env` and `db.sqlite3` are already excluded in `.gitignore`) and that `requirements.txt`, `vercel.json`, and `portfolio/migrations/0001_initial.py` are present.

### Step 2: Create and Connect a GitHub Repository

1. Sign in to [GitHub](https://github.com/) and create a new repository (e.g., `vonarvin-portfolio`).
2. Initialize Git and push your project from Terminal:

```bash
cd ~/Downloads/VonArvin_Portfolio
git init
git add .
git commit -m "Initial commit: Von Arvin L. Fuentes Django 5.0.4 portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/vonarvin-portfolio.git
git push -u origin main
```

### Step 3: Provision a Production PostgreSQL Database

1. Create a free PostgreSQL database on [Neon](https://neon.tech/) or [Supabase](https://supabase.com/).
2. Copy the PostgreSQL connection URI (it looks like `postgresql://user:password@host/dbname?sslmode=require`).

### Step 4: Connect Your Repository to Vercel

1. Sign in to [Vercel](https://vercel.com/) and click **Add New… → Project**.
2. Import your `vonarvin-portfolio` GitHub repository.
3. Vercel automatically detects `vercel.json` and uses `@vercel/python` with `vonarvin_site/wsgi.py`.

### Step 5: Set Production Environment Variables in Vercel

In your Vercel Project → **Settings → Environment Variables**, add:

| Variable | Example Value |
|---|---|
| `SECRET_KEY` | A strong random 50+ character key (generate with `python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"`) |
| `DEBUG` | `False` |
| `ALLOWED_HOSTS` | `.vercel.app,your-custom-domain.com` |
| `CSRF_TRUSTED_ORIGINS` | `https://*.vercel.app,https://your-custom-domain.com` |
| `DATABASE_URL` | `postgresql://USER:PASSWORD@HOST:PORT/DBNAME?sslmode=require` |

Never hardcode secrets or database credentials in source files.

### Step 6: Run Production Migrations Against Your External Database

From your local machine (with `.venv` activated), run migrations once against your production PostgreSQL URL:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DBNAME?sslmode=require" python manage.py migrate
```

Optionally create a production admin superuser:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DBNAME?sslmode=require" python manage.py createsuperuser
```

### Step 7: Deploy & Test the Live Website

1. Click **Deploy** in Vercel (or redeploy after setting environment variables).
2. Open your live `.vercel.app` URL and verify:
   - All sections render cleanly on desktop, tablet, and mobile.
   - All static images, Playfair Display / Poppins fonts, CSS, and JavaScript load with HTTP 200.
   - Navigation links, mobile drawer, and responsive preview tabs work smoothly.
   - Submitting the contact form returns a confirmation message and stores the record in PostgreSQL (verifiable via `/admin/`).

### Step 8: Updating the Website After Future Code Changes

Whenever you edit code, templates, or images locally:

```bash
git add .
git commit -m "Describe your update"
git push origin main
```

Vercel automatically builds and deploys the new commit. If you modify `portfolio/models.py`, run `python manage.py makemigrations`, commit the new migration file, and run `DATABASE_URL="..." python manage.py migrate` against your production database.

---

## Replacing Images

All images live in `static/images/` and can be swapped directly by keeping the same filenames:

- `von-arvin-portrait.jpg` — Hero & Introduction portrait
- `about-student.jpg` — About Me editorial photo
- `hobby-jogging.jpg` — 01 Jogging
- `hobby-fishkeeping.jpg` — 02 Fish Keeping
- `hobby-dancing.jpg` — 03 Dancing
- `hobby-badminton.jpg` — 04 Badminton
- `hobby-basketball.jpg` — 05 Basketball
