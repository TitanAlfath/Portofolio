# REST API SPECIFICATION - TITAN ALFATAH
**Base Path:** `/api/v1`  
**Content-Type:** `application/json`  

---

## 1. Response Standard

Semua response API mengikuti format standar:
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5
  }
}
```

Error response:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request payload",
    "details": [
      { "field": "email", "issue": "Invalid email address format" }
    ]
  }
}
```

---

## 2. Public Endpoints (Read-Only & Inquiries)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/v1/health` | Healthcheck and server timestamp | No |
| `GET` | `/api/v1/profile` | Public biography, skills, and education | No |
| `GET` | `/api/v1/projects` | List published projects (with filter, search, pagination) | No |
| `GET` | `/api/v1/projects/:slug` | Detailed project case study | No |
| `GET` | `/api/v1/experiences` | Professional experience timeline | No |
| `GET` | `/api/v1/organizations` | Leadership and organizational timeline | No |
| `GET` | `/api/v1/certificates` | Verified certificates | No |
| `GET` | `/api/v1/achievements` | Honors, awards, and competitions | No |
| `GET` | `/api/v1/articles` | Published journal articles | No |
| `GET` | `/api/v1/articles/:slug` | Article content by slug | No |
| `GET` | `/api/v1/gallery` | Visual activity documentation | No |
| `POST` | `/api/v1/contact` | Submit contact form / collaboration inquiry (Rate limited) | No |

---

## 3. Admin Protected Endpoints (`/api/v1/admin/*`)

*Header wajib:* `Authorization: Bearer <FIREBASE_ID_TOKEN>`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/admin/dashboard/stats` | Aggregate metrics (projects, articles, messages, etc.) |
| `GET` | `/api/v1/admin/audit-logs` | Recent audit events of content changes |
| `GET` | `/api/v1/admin/messages` | List incoming contact inquiries |
| `PATCH` | `/api/v1/admin/messages/:id/read` | Mark message as read/archived |
| `DELETE` | `/api/v1/admin/messages/:id` | Delete message |
| `POST` | `/api/v1/admin/profile` | Update profile settings, education, skills |
| `GET` | `/api/v1/admin/projects` | List all projects (including drafts/archived) |
| `POST` | `/api/v1/admin/projects` | Create a new project |
| `PUT` | `/api/v1/admin/projects/:id` | Update project details |
| `DELETE` | `/api/v1/admin/projects/:id` | Delete project |
| `GET` | `/api/v1/admin/experiences` | List all experiences |
| `POST` | `/api/v1/admin/experiences` | Create experience entry |
| `PUT` | `/api/v1/admin/experiences/:id` | Update experience entry |
| `DELETE` | `/api/v1/admin/experiences/:id` | Delete experience entry |
| `GET` | `/api/v1/admin/organizations` | List all organizations |
| `POST` | `/api/v1/admin/organizations` | Create organization entry |
| `PUT` | `/api/v1/admin/organizations/:id` | Update organization entry |
| `DELETE` | `/api/v1/admin/organizations/:id` | Delete organization entry |
| `GET` | `/api/v1/admin/certificates` | List all certificates |
| `POST` | `/api/v1/admin/certificates` | Create certificate entry |
| `PUT` | `/api/v1/admin/certificates/:id` | Update certificate entry |
| `DELETE` | `/api/v1/admin/certificates/:id` | Delete certificate entry |
| `GET` | `/api/v1/admin/achievements` | List all achievements |
| `POST` | `/api/v1/admin/achievements` | Create achievement entry |
| `PUT` | `/api/v1/admin/achievements/:id` | Update achievement entry |
| `DELETE` | `/api/v1/admin/achievements/:id` | Delete achievement entry |
| `GET` | `/api/v1/admin/articles` | List all articles (including drafts) |
| `POST` | `/api/v1/admin/articles` | Create a new article |
| `PUT` | `/api/v1/admin/articles/:id` | Update article |
| `DELETE` | `/api/v1/admin/articles/:id` | Delete article |
| `GET` | `/api/v1/admin/gallery` | List all gallery items |
| `POST` | `/api/v1/admin/gallery` | Create gallery item |
| `PUT` | `/api/v1/admin/gallery/:id` | Update gallery item |
| `DELETE` | `/api/v1/admin/gallery/:id` | Delete gallery item |
| `POST` | `/api/v1/admin/media/upload` | Secure file upload to Firebase Storage |
