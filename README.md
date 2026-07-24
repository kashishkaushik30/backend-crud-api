# Backend CRUD API

A RESTful Backend API built using Node.js, Express.js and MongoDB.

## Features

- Create Backend Entry
- Get All Entries
- Get Entry by ID
- Update Entry
- Delete Entry
- Toggle Completion Status
- Search
- Pagination
- Sorting
- Async Error Handler
- Custom Error Middleware

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

```bash
npm install
```

Create a .env file

```
MONGO_URI=your_mongodb_connection
PORT=6001
```

Run

```bash
npm run dev
```

## API Endpoints

POST /api/add

GET /api/backends

GET /api/backends/:id

PUT /api/backends/:id

PATCH /api/backends/:id/toggle

DELETE /api/:id