# Sellia - Real-Time Chat Application

A modern real-time chat application built with Vue 3, NestJS, Socket.io, and MongoDB.

## Features

- Real-time messaging with Socket.io
- Dark mode UI
- Message history (recent 50 messages on load)
- Typing indicators
- Input validation
- Security features (XSS prevention, rate limiting)
- Unit tests (Frontend & Backend)

## Tech Stack

**Frontend:** Vue 3 (Options API), Pinia, Socket.io Client, TypeScript, Vite, Vitest, DOMPurify

**Backend:** NestJS, Socket.io, MongoDB, Mongoose, Jest, Helmet, class-validator

## Installation

### Prerequisites
- Node.js 20.x+
- MongoDB Atlas account
- npm

### Setup

**1. Backend**
```bash
cd api
npm install
```

Create `api/.env`:
```env
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chat-app
CORS_ORIGIN=http://localhost:5173
SOCKET_CORS_ORIGIN=http://localhost:5173
```

**2. Frontend**
```bash
cd front
npm install
```

Environment files are pre-configured in `front/.env`.

## Running

**Backend:**
```bash
cd api
npm run start:dev  # Development
npm run build && npm run start:prod  # Production
```

**Frontend:**
```bash
cd front
npm run dev  # Development (http://localhost:5173)
npm run build && npm run preview  # Production
```

## Testing

```bash
cd api && npm test      # Backend tests
cd front && npm test    # Frontend tests
```

## API Endpoints

- `POST /messages` - Create message
- `GET /messages/recent` - Get recent messages (params: room, limit)

## Socket Events

**Client → Server:**
- `user:join` - Join room
- `message:send` - Send message
- `user:typing` - Typing status

**Server → Client:**
- `message:received` - New message
- `user:joined` - User joined
- `user:left` - User left
- `user:typing` - Typing indicator

## Security

- **Backend:** Helmet (HTTP headers), Rate limiting (10 req/10s), Input validation, CORS
- **Frontend:** DOMPurify (XSS prevention), Input sanitization

## Architecture

**Backend:** Layered architecture (Controller → Service → Repository)

**Frontend:** Component-based with Pinia for state management

Design patterns: Repository, DTO, Dependency Injection, Observer (Socket.io)
