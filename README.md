# Movie Search + Favorites App

A simple full-stack movie search application built with:

- **Frontend:** Next.js 14 (App Router, TypeScript, TanStack Query)
- **Backend:** NestJS (REST API + OMDb integration)
- **Persistence:** In-memory backend + browser localStorage

---

## Features

✅ Search movies via OMDb API  
✅ Add / remove movies from favorites  
✅ Persist favorites in browser localStorage  
✅ Pagination support (Next / Prev)  
✅ Mobile-friendly responsive UI  
✅ Built with TanStack Query for data fetching + caching  

---

## Project Structure

```

movie-app/
│
├── backend/
│   ├── src/
│   │   ├── app.module.ts
│   │   ├── main.ts
│   │   └── movies/
│   │       ├── movies.controller.ts
│   │       ├── movies.module.ts
│   │       └── movies.service.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── Providers.tsx
│   │   │   ├── page.tsx
│   │   │   └── favorites/page.tsx
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   └── MovieCard.tsx
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   └── localFavorites.ts
│   ├── package.json
│   └── next.config.js
│
└── README.md

````

---

## Setup Instructions

### 1. Backend
```bash
cd backend
npm install

The backend uses the **OMDb API** for movie data.

> 🔑 **Note:** An OMDb API key is already included in the file for testing purposes.
> we can replace it later with your .env in production

npm run start:dev
````

Backend runs on **[http://localhost:3001](http://localhost:3001)**

---

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **[http://localhost:3000](http://localhost:3000)**

---

## API Endpoints

| Method | Endpoint                         | Description              |
| ------ | -------------------------------- | ------------------------ |
| GET    | `/movies/search?q=batman&page=1` | Search OMDb              |
| GET    | `/movies/favorites`              | Get favorite movies      |
| POST   | `/movies/favorites`              | Add a movie to favorites |
| DELETE | `/movies/favorites?id=tt1234567` | Remove from favorites    |

---

## Production Readiness

If this were to be deployed to production, you would want to add:

* ✅ **Database** (PostgreSQL / MongoDB / Prisma ORM)
* ✅ **Authentication** (JWT or OAuth)
* ✅ **Validation** (class-validator in NestJS)
* ✅ **Error handling** middleware
* ✅ **HTTPS / environment config** (dotenv-safe)
* ✅ **CI/CD pipeline** (GitHub Actions + Vercel + Docker)
* ✅ **Unit tests** (Jest for backend, React Testing Library for frontend)
* ✅ **Rate limiting & logging** (NestJS Interceptors)

---