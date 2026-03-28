no# University Finder & Career Guidance System - Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     FRONTEND LAYER (React + Vite)              │
│  ┌────────────┬──────────────┬─────────────┬──────────────┐    │
│  │ Auth Pages │ Student      │ Recommend.  │ Admin        │    │
│  │            │ Dashboard    │ Engine UI   │ Dashboard    │    │
│  └────────────┴──────────────┴─────────────┴──────────────┘    │
│                                                                  │
│  Redux Store | React Router | Axios Client                    │
└──────────────────────────────┬──────────────────────────────────┘
                               │ REST API
                               │ JWT Auth
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│              BACKEND LAYER (Node.js + Express)                 │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Auth Routes  │  │ User Routes  │  │ Univ Routes  │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Mentor Route │  │ Payment      │  │ Admin Route  │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ ML Engine    │  │ Chatbot      │  │ CV Generator │          │
│  │ (Python API) │  │ Service      │  │              │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                  │
│  Middleware: Auth | CORS | Validation | Error Handling        │
└──────────────────────────┬───────────────────────────────────────┘
                           │
            ┌──────────────┼──────────────┐
            │              │              │
            ▼              ▼              ▼
    ┌────────────┐  ┌────────────┐  ┌─────────────┐
    │  MongoDB   │  │  Python ML │  │  Stripe     │
    │   Atlas    │  │   Server   │  │  (Payment)  │
    └────────────┘  └────────────┘  └─────────────┘
            ▲
    Universities
    Courses
    Students
    Careers
    Mentors
    Payments
    Sessions
```

## Detailed Architecture

### 1. Frontend Architecture (React + Vite)
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **API Client**: Axios with interceptors for JWT
- **UI Components**: React + TailwindCSS
- **Authentication**: JWT stored in localStorage
- **Modules**:
  - Auth Module (Login/Register)
  - Student Dashboard
  - University & Course Finder
  - ML Recommendations
  - Mentorship Booking
  - CV Generator
  - Admin Panel
  - Chatbot Widget

### 2. Backend Architecture (Node.js + Express)
- **Server**: Express.js
- **Authentication**: JWT (HS256)
- **API Pattern**: REST
- **Role-Based Access**: Admin, Student, Mentor
- **Routes Structure**:
  ```
  /api/v1/auth/
  /api/v1/students/
  /api/v1/universities/
  /api/v1/courses/
  /api/v1/recommendations/
  /api/v1/mentors/
  /api/v1/payments/
  /api/v1/chatbot/
  /api/v1/admin/
  ```
- **Middleware**: Auth, CORS, Validation, Error Handling
- **External Integrations**: 
  - Stripe API
  - Python ML Server (HTTP calls)
  - SendGrid (email)

### 3. ML Engine Architecture (Python)
- **Framework**: scikit-learn + Flask
- **Models**:
  - University Recommendation (KNN + Content Filtering)
  - Career Path Prediction (Random Forest)
  - Certification Suggestion (Cosine Similarity)
  - Intent Classification (Naive Bayes)
- **Input Processing**: Data validation & normalization
- **Output**: Confidence scores + Rankings
- **Integration**: REST endpoints called by Node.js

### 4. Database Schema (MongoDB)
- Users Collection
- StudentProfiles Collection
- Universities Collection
- Courses Collection
- Careers Collection
- Certifications Collection
- Mentors Collection
- MentorshipSessions Collection
- Payments Collection
- Feedback Collection

---

## Data Flow

### University Recommendation Flow
```
Student Input (Stream, Results, Z-Score, Budget)
    ↓
[Backend Validation]
    ↓
[Python ML Engine - Content + KNN]
    ├─ Filter by budget & location
    ├─ KNN similarity matching
    ├─ Calculate scores
    └─ Rank results
    ↓
[Cache Results in MongoDB]
    ↓
[Return to Frontend with Confidence Scores]
    ↓
[Display in UI with Details]
```

### Career Path Recommendation Flow
```
Student Input (Subjects, Performance, Ambition)
    ↓
[Feature Engineering]
    ↓
[Random Forest Classifier]
    ├─ Career probability scores
    ├─ Required skills
    └─ Success probability
    ↓
[Suggest Certifications]
    ↓
[Link to Mentors]
    ↓
[Return Combined Recommendation]
```

---

## Key Design Decisions

1. **ML as Microservice**: Separate Python service allows independent scaling
2. **JWT Authentication**: Stateless, scalable auth mechanism
3. **MongoDB Choice**: Flexible schema for diverse data types
4. **Content-Based Filtering**: Starts simple, can evolve to collaborative
5. **Role-Based Access**: Admin, Student, Mentor roles with specific permissions
6. **Stripe Integration**: Test mode for development, live mode for production

---

## Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 + Vite | Fast, modern UI |
| State | Redux Toolkit | Global state management |
| Styling | TailwindCSS | Responsive design |
| Backend | Node.js + Express | API server |
| Auth | JWT (HS256) | Stateless authentication |
| Database | MongoDB Atlas | NoSQL data storage |
| ML | Python + scikit-learn | ML models & predictions |
| Payments | Stripe API | Payment processing |
| Deployment | Docker + AWS/Heroku | Container deployment |

---

## Security Considerations

1. **Environment Variables**: All secrets in .env files
2. **JWT Secrets**: Rotate keys in production
3. **Password Hashing**: bcrypt with salt rounds
4. **CORS**: Restrict origins in production
5. **Input Validation**: Zod for request validation
6. **SQL Injection Prevention**: Using MongoDB (not vulnerable to SQL injection)
7. **Rate Limiting**: Implement on payment endpoints
8. **HTTPS Only**: Force in production

