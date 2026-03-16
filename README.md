# OTOPARCA - Auto Parts Marketplace

Production-focused marketplace monorepo with Next.js frontend and Express backend.

## Architecture

- `frontend`: Next.js + Tailwind + real-time chat UI + i18n starter
- `backend`: Express API + MongoDB + JWT auth + Socket.IO + Redis cache + analytics
- `uploads`: image storage for listing files

## Quick Start

1. Copy env file:
   ```bash
   cp .env.example .env
   ```
2. Run with Docker:
   ```bash
   docker compose up --build
   ```
3. Open:
   - Frontend: http://localhost:3000
   - API: http://localhost:5000

## API Endpoints

- `/api/auth`
- `/api/users`
- `/api/listings`
- `/api/messages`
- `/api/favorites`
- `/api/ratings`
- `/api/admin`
- `/api/analytics`

## Included Product Features

- Registration/login via email or phone
- JWT access + refresh token flow
- Role-based access (`user`, `seller`, `admin`)
- Listing creation/edit/delete, multi-image upload, image compression
- Listing search, filtering, pagination, similar listings
- Favorites system with counters
- Socket.IO real-time messaging + typing channel
- Admin moderation + analytics dashboard APIs
- Security hardening: helmet, CORS, rate-limit, sanitize, HPP, XSS cleaning
- Redis API response caching
- Custom event analytics model
- SEO basics: metadata + sitemap endpoint
- Dockerized deployment setup

## Notes

This repository provides a complete startup-grade foundation with scalable structure and production concerns handled. You can further extend with payments, advanced moderation workflows, and CI/CD as next steps.
