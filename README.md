# CampusConnect AI

Full-stack college website and management portal: React (Vite) + Bootstrap 5, Node/Express, MongoDB (Mongoose), JWT + bcrypt auth, and a Python Flask AI chatbot service (demo mode without an API key).

## Structure
```
frontend/    React app (public site, student portal, admin dashboard)
backend/     Express REST API, Mongoose models, seed script
ai-service/  Flask chatbot (keyword retrieval; optional LLM)
docker-compose.yml
```

## Quick start (local)
Requires Node 20+, Python 3.10+, MongoDB running on localhost:27017.
```bash
# 1. Backend
cd backend && cp .env.example .env     # set JWT_SECRET
npm install && npm run seed && npm run dev

# 2. AI service
cd ai-service && cp .env.example .env
pip install -r requirements.txt && python app.py

# 3. Frontend
cd frontend && npm install && npm run dev   # http://localhost:5173
```
Seeded logins:
- Admin: `admin@campusconnect.example` / `Admin@12345` at `/admin/login`
- Student: `student@campusconnect.example` / `Student@123` at `/login`

## Docker
```bash
cp backend/.env.example backend/.env && cp ai-service/.env.example ai-service/.env
docker compose up --build
docker compose exec backend node config/seed.js
```
Open http://localhost:8080.

## AI chatbot
The widget calls `POST /api/chat` (Node), which loads the **CollegeKnowledgeBase** collection and forwards it to Flask `POST /chat`. Flask retrieves matching entries and, if `LLM_API_KEY` is set, asks the LLM to answer only from them; otherwise it returns the matched text (demo mode). Unanswerable questions get a clear "information not available" reply. Admins edit the knowledge base under Admin → Chatbot Knowledge. Chat history is stored for logged-in users. Keys live only in `.env` files, never in frontend code.

## API overview
- Public: `GET /api/{announcements,events,placements,courses,faculty,departments}`, `POST /api/contact`, `POST /api/chat`
- Auth: `POST /api/auth/{register,login,admin-login}`, `GET /api/auth/me`
- Student (JWT, role student): `/api/student/{dashboard,profile,courses,results,attendance,timetable,assignments}`
- Admin (JWT, role admin): `/api/admin/{students,faculty,announcements,departments,courses,events,placements,knowledge}` CRUD, `/api/admin/documents` upload, `/api/admin/stats`

## Logo and images
`frontend/src/assets/logo.svg` is a neutral placeholder. To use your institution's logo, replace that file with one you have permission to use. Campus photos load from Unsplash placeholders in `src/assets/images.js`; replace with your own photos.

## Notes
- Sample statistics, faculty and dates are demo data; replace with official content.
- Rate limiting is applied to auth routes; uploads are limited to 5MB and restricted file types.
