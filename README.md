# 🚀 Portfolio CMS Backend API

Backend API untuk Portfolio CMS dengan Express + TypeScript + Supabase.

## 📋 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 20+ | Runtime |
| Express | 5.x | Web Framework |
| TypeScript | 5.x | Type Safety |
| Supabase | - | Database + Auth + Storage |
| Zod | 4.x | Validation |
| Multer | 2.x | File Upload |

## 🏃 Quick Start

### Prerequisites

- Node.js 20+
- npm or pnpm
- Supabase Project ([Free Tier](https://supabase.com))

### Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your Supabase credentials
```

### Environment Variables

```env
PORT=3001
NODE_ENV=development
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_JWT_SECRET=your-jwt-secret
CORS_ORIGIN=http://localhost:5173
```

### Running the Server

```bash
# Development (with hot reload)
npm run dev

# Production build
npm run build
npm start
```

Server akan berjalan di `http://localhost:3001`

---

## 🗄️ Database Setup

### Step 1: Create Projects Table

Jalankan `database-schema.sql` di Supabase SQL Editor:

```sql
-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  problem TEXT,
  solution TEXT,
  category TEXT NOT NULL CHECK (category IN ('Web', 'Mobile', 'Design')),
  image_url TEXT,
  tech_stack TEXT[],
  demo_url TEXT,
  repo_url TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Step 2: Setup Storage Bucket

1. Buka Supabase Dashboard → Storage
2. Create bucket: `project-images`
3. Set bucket policy: **Public Read**

### Step 3: ⚠️ PENTING - Create Admin User

> **Supabase Auth users TIDAK bisa dibuat via SQL!**

**Cara membuat Admin User:**

1. Buka **Supabase Dashboard** → **Authentication** → **Users**
2. Klik **"Add user"** → **"Create new user"**
3. Masukkan:
   - **Email:** `admin@yourdomain.com` (ganti dengan email Anda)
   - **Password:** (minimal 6 karakter, recommended 12+)
   - **Auto Confirm User:** ✅ **CENTANG INI!**
4. Klik **"Create user"**
5. User admin siap digunakan untuk login di `/login-admin`

> 📌 Lihat `seed-admin-guide.sql` untuk detail lengkap.

---

## 📡 API Endpoints

Base URL: `http://localhost:3001/api/v1`

### 🔓 Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/public/ping` | Test public access |
| GET | `/projects` | Get all projects |
| GET | `/projects/featured` | Get featured projects (max 5) |
| GET | `/projects/:id` | Get single project |

### 🔒 Protected Endpoints (Require JWT)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/protected/me` | Get current user info |
| POST | `/projects` | Create new project |
| PUT | `/projects/:id` | Update project |
| DELETE | `/projects/:id` | Delete project |
| POST | `/upload` | Upload image |

### Authentication

Protected endpoints memerlukan JWT Bearer token:

```
Authorization: Bearer <your-supabase-jwt-token>
```

**Cara mendapatkan token:**
1. Login via Supabase Auth dari frontend
2. Frontend akan menerima `access_token`
3. Kirim token tersebut di header `Authorization`

---

## 📁 Project Structure

```
be-portfolio/
├── src/
│   ├── config/
│   │   ├── env.ts              # Zod-validated env vars
│   │   └── supabase.ts         # Supabase client
│   ├── controllers/
│   │   ├── project-controller.ts
│   │   └── upload-controller.ts
│   ├── middlewares/
│   │   ├── auth-middleware.ts   # JWT Bearer validation
│   │   ├── error-middleware.ts  # Global error handler
│   │   └── upload-middleware.ts # Multer config
│   ├── routes/
│   │   └── api-routes.ts       # All endpoints
│   ├── services/
│   │   ├── project-service.ts  # Business logic
│   │   └── upload-service.ts   # Supabase Storage
│   ├── utils/
│   │   └── app-error.ts        # Custom error class
│   └── app.ts                  # Express app entry
├── dist/                       # Compiled output
├── migrations/
│   └── add-problem-solution.sql
├── database-schema.sql         # Initial DB setup
├── seed-admin-guide.sql        # Admin user setup guide
├── Procfile                    # Railway deployment
├── package.json
└── tsconfig.json
```

---

## 🚀 Deployment (Railway)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

### Step 2: Deploy to Railway

1. Buka [railway.app](https://railway.app)
2. Login dengan GitHub
3. **New Project** → **Deploy from GitHub Repo**
4. Pilih repository → Pilih folder `be-portfolio`

### Step 3: Set Environment Variables

Di Railway Dashboard, tambahkan:

| Variable | Value |
|----------|-------|
| `PORT` | (Railway auto-provides) |
| `NODE_ENV` | `production` |
| `SUPABASE_URL` | `https://your-project.supabase.co` |
| `SUPABASE_ANON_KEY` | Your anon key |
| `SUPABASE_JWT_SECRET` | Your JWT secret |
| `CORS_ORIGIN` | `https://your-frontend.netlify.app` |

### Step 4: Verify

- Check logs di Railway Dashboard
- Test: `https://your-app.railway.app/health`

---

## 🔒 Security Features

- ✅ **Helmet.js** - Security headers
- ✅ **CORS** - Configured origin policy
- ✅ **JWT Validation** - Supabase Auth verification
- ✅ **Input Validation** - Zod schema validation
- ✅ **RLS Policies** - Database-level security
- ✅ **File Upload** - Type and size validation (max 2MB)

---

## 📝 Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "details": "Human-readable error message",
    "hint": "Optional debugging hint"
  }
}
```

**Error Codes:**
- `UNAUTHORIZED` (401) - Missing or invalid token
- `FORBIDDEN` (403) - Not enough permissions
- `NOT_FOUND` (404) - Resource not found
- `VALIDATION_ERROR` (400) - Invalid input data
- `UPLOAD_ERROR` (500) - Upload failed
- `INTERNAL_ERROR` (500) - Unexpected server error

---

## 📄 License

MIT
