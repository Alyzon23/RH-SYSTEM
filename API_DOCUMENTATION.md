# API Documentation - RH System Backend

**Base URL:** `http://localhost:3000/api`

---

## 🔐 Authentication

### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get Profile
```http
GET /auth/profile
Authorization: Bearer {token}
```
**Response:**
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "USER",
  "position": "Developer",
  "department": "IT"
}
```

---

## 👥 Users

### Get All Users (ADMIN/COLLABORATOR)
```http
GET /users
Authorization: Bearer {token}
```
**Response:**
```json
[
  {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER",
    "position": "Developer",
    "department": "IT",
    "phone": "+1234567890",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### Get User by ID
```http
GET /users/:id
Authorization: Bearer {token}
```
**Response:**
```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "USER",
  "position": "Developer",
  "department": "IT",
  "phone": "+1234567890",
  "isActive": true
}
```

### Create User (ADMIN)
```http
POST /users
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "password123",
  "role": "COLLABORATOR",
  "position": "Manager",
  "department": "HR",
  "phone": "+1234567890"
}
```

### Update User
```http
PATCH /users/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "John Updated",
  "position": "Senior Developer",
  "phone": "+0987654321"
}
```

### Delete User (ADMIN)
```http
DELETE /users/:id
Authorization: Bearer {token}
```

---

## 📁 Projects

### Get All Projects (Public)
```http
GET /projects
```
**Response:**
```json
[
  {
    "id": "uuid",
    "title": "E-commerce Platform",
    "description": "Full-stack e-commerce solution",
    "type": "APP",
    "technologies": ["React", "Node.js", "PostgreSQL"],
    "imageUrl": "https://example.com/image.jpg",
    "demoUrl": "https://demo.example.com",
    "githubUrl": "https://github.com/user/repo",
    "isActive": true,
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": "2024-06-01T00:00:00.000Z",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### Get Active Projects (Public)
```http
GET /projects/active
```

### Get Project by ID (Public)
```http
GET /projects/:id
```

### Create Project (ADMIN/COLLABORATOR)
```http
POST /projects
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "E-commerce Platform",
  "description": "Full-stack e-commerce solution with payment integration",
  "type": "APP",
  "technologies": ["React", "Node.js", "PostgreSQL", "Stripe"],
  "imageUrl": "https://example.com/image.jpg",
  "demoUrl": "https://demo.example.com",
  "githubUrl": "https://github.com/user/repo",
  "startDate": "2024-01-01",
  "endDate": "2024-06-01"
}
```
**Project Types:** `APP`, `WEBSITE`, `GAME`

### Update Project (ADMIN/COLLABORATOR)
```http
PATCH /projects/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "isActive": false
}
```

### Delete Project (ADMIN)
```http
DELETE /projects/:id
Authorization: Bearer {token}
```

---

## 📊 Analytics

### Track Visit (Public)
```http
POST /analytics/track
Content-Type: application/json

{
  "page": "/home",
  "referrer": "https://google.com"
}
```
**Response:**
```json
{
  "id": "uuid",
  "page": "/home",
  "referrer": "https://google.com",
  "ip": "192.168.1.1",
  "userAgent": "Mozilla/5.0...",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Get Statistics (ADMIN/COLLABORATOR)
```http
GET /analytics/stats
Authorization: Bearer {token}
```
**Response:**
```json
{
  "totalVisits": 1500,
  "visitsToday": 45,
  "visitsLast7Days": 320,
  "pageViews": [
    { "page": "/home", "count": "500" },
    { "page": "/projects", "count": "300" },
    { "page": "/about", "count": "200" }
  ],
  "dailyVisits": [
    { "date": "2024-01-15", "count": "45" },
    { "date": "2024-01-14", "count": "52" }
  ]
}
```

### Get Recent Visits (ADMIN/COLLABORATOR)
```http
GET /analytics/recent
Authorization: Bearer {token}
```
**Response:**
```json
[
  {
    "id": "uuid",
    "page": "/home",
    "ip": "192.168.1.1",
    "userAgent": "Mozilla/5.0...",
    "referrer": "https://google.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

## 🔑 User Roles & Permissions

| Endpoint | PUBLIC | USER | COLLABORATOR | ADMIN |
|----------|--------|------|--------------|-------|
| POST /auth/register | ✅ | ✅ | ✅ | ✅ |
| POST /auth/login | ✅ | ✅ | ✅ | ✅ |
| GET /auth/profile | ❌ | ✅ | ✅ | ✅ |
| GET /users | ❌ | ❌ | ✅ | ✅ |
| GET /users/:id | ❌ | ✅ (own) | ✅ (own) | ✅ |
| POST /users | ❌ | ❌ | ❌ | ✅ |
| PATCH /users/:id | ❌ | ✅ (own) | ✅ (own) | ✅ |
| DELETE /users/:id | ❌ | ❌ | ❌ | ✅ |
| GET /projects | ✅ | ✅ | ✅ | ✅ |
| GET /projects/active | ✅ | ✅ | ✅ | ✅ |
| GET /projects/:id | ✅ | ✅ | ✅ | ✅ |
| POST /projects | ❌ | ❌ | ✅ | ✅ |
| PATCH /projects/:id | ❌ | ❌ | ✅ | ✅ |
| DELETE /projects/:id | ❌ | ❌ | ❌ | ✅ |
| POST /analytics/track | ✅ | ✅ | ✅ | ✅ |
| GET /analytics/stats | ❌ | ❌ | ✅ | ✅ |
| GET /analytics/recent | ❌ | ❌ | ✅ | ✅ |

---

## 📝 Frontend Implementation Examples

### React/JavaScript Example

```javascript
const API_URL = 'http://localhost:3000/api';

// Login
async function login(email, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data;
}

// Get Projects
async function getProjects() {
  const response = await fetch(`${API_URL}/projects`);
  return response.json();
}

// Create Project (with auth)
async function createProject(projectData) {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_URL}/projects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(projectData)
  });
  return response.json();
}

// Track Visit
async function trackVisit(page) {
  await fetch(`${API_URL}/analytics/track`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      page,
      referrer: document.referrer 
    })
  });
}

// Get Analytics Stats
async function getStats() {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_URL}/analytics/stats`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return response.json();
}
```

### Axios Example

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

// Add token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Login
export const login = (email, password) => 
  api.post('/auth/login', { email, password });

// Get Projects
export const getProjects = () => 
  api.get('/projects');

// Create Project
export const createProject = (data) => 
  api.post('/projects', data);

// Track Visit
export const trackVisit = (page, referrer) => 
  api.post('/analytics/track', { page, referrer });

// Get Stats
export const getStats = () => 
  api.get('/analytics/stats');
```

---

## ⚠️ Error Responses

```json
{
  "statusCode": 400,
  "message": ["email must be an email"],
  "error": "Bad Request"
}
```

```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

```json
{
  "statusCode": 403,
  "message": "Forbidden resource"
}
```

```json
{
  "statusCode": 404,
  "message": "User not found",
  "error": "Not Found"
}
```
