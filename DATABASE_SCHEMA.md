# MongoDB Database Schema Design

## Collections Overview

### 1. Users Collection
Stores authentication and basic user information.

```javascript
{
  _id: ObjectId,
  email: String, // unique
  passwordHash: String, // bcrypt hashed
  firstName: String,
  lastName: String,
  role: Enum["student", "mentor", "admin"], // default: "student"
  profilePicture: String, // URL
  createdAt: Date,
  updatedAt: Date,
  lastLogin: Date,
  isActive: Boolean, // default: true
  emailVerified: Boolean, // default: false
  verificationToken: String, // optional
}
```

**Indexes**: `email (unique)`, `role`, `createdAt`

---

### 2. StudentProfiles Collection
Extended student information linked to Users.

```javascript
{
  _id: ObjectId,
  userId: ObjectId, // ref: Users
  alStream: Enum["Science", "Commerce", "Arts"], // A/L stream
  subjects: [
    {
      name: String,
      result: Enum["A", "B", "C", "S", "F"],
      marks: Number
    }
  ],
  zScore: Number, // 0-2.0
  careerAmbition: String,
  budgetRange: {
    min: Number,
    max: Number,
    currency: String // "LKR" or "USD"
  },
  preferredLocation: [String], // ["Colombo", "Kandy", etc.]
  workExperience: Number, // years
  languages: [String], // ["Sinhala", "English", "Tamil"]
  interests: [String], // ["Technology", "Business", etc.]
  skills: [String],
  averageScore: Number, // calculated from results
  strengths: [String], // inferred from results
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `userId (unique)`, `alStream`, `zScore`, `careerAmbition`

---

### 3. Universities Collection
Master data for universities.

```javascript
{
  _id: ObjectId,
  name: String, // unique
  type: Enum["Government", "Private"],
  location: String,
  district: String,
  country: String, // "Sri Lanka"
  website: String,
  contactEmail: String,
  phone: String,
  established: Number, // year
  ranking: {
    national: Number,
    international: Number
  },
  facilities: [String], // ["Library", "Sports", "Hostel"]
  accreditations: [String],
  cutoffZScore: Number, // minimum Z-score required
  scholarshipsAvailable: Boolean,
  maleRatio: Number, // 0-1
  femaleRatio: Number, // 0-1
  totalStudents: Number,
  faculty: {
    professors: Number,
    associateProfessors: Number,
    lecturers: Number
  },
  averageRating: Number, // 1-5
  ratingCount: Number,
  reviews: [
    {
      studentId: ObjectId,
      rating: Number,
      comment: String,
      createdAt: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `name (unique)`, `type`, `district`, `cutoffZScore`, `averageRating`

---

### 4. Courses Collection
Degree programs offered by universities.

```javascript
{
  _id: ObjectId,
  universityId: ObjectId, // ref: Universities
  name: String,
  code: String, // unique per university
  stream: Enum["Science", "Commerce", "Arts", "Engineering"],
  duration: Number, // years
  credits: Number,
  tuitionFee: {
    amount: Number,
    currency: String, // "LKR" or "USD"
    perYear: Boolean
  },
  hostelFee: {
    amount: Number,
    currency: String
  },
  minimumZScore: Number,
  minimumSubjects: [String], // required A/L subjects
  description: String,
  careerOutcomes: [String], // careers this leads to
  employmentRate: Number, // 0-1
  averageSalary: {
    amount: Number,
    currency: String,
    yearsAfterGraduation: Number
  },
  intakes: [
    {
      batch: Number, // 2024, 2025
      seatsAvailable: Number,
      applicationDeadline: Date,
      maleQuota: Number,
      femaleQuota: Number
    }
  ],
  syllabus: String, // URL or text
  assignmentModules: [
    {
      semester: Number,
      name: String,
      credits: Number
    }
  ],
  placementRate: Number, // 0-1
  industryPartners: [String],
  internshipOpportunities: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `universityId`, `stream`, `minimumZScore`, `employmentRate`

---

### 5. Careers Collection
Career paths and their requirements.

```javascript
{
  _id: ObjectId,
  title: String, // e.g., "Software Engineer"
  category: String, // e.g., "Technology", "Finance"
  description: String,
  averageSalary: {
    junior: Number,
    mid: Number,
    senior: Number,
    currency: String
  },
  demandLevel: Enum["High", "Medium", "Low"],
  growthRate: Number, // percentage
  requiredSkills: [String], // ["Python", "React", "SQL"]
  preferredSkills: [String],
  requiredDegrees: [String], // degree names
  experienceRequired: Number, // years
  certifications: [String], // certification names
  jobOpenings: Number, // current market openings
  workEnvironment: [String], // ["Remote", "Office", "Hybrid"]
  careerPath: [
    {
      level: Enum["Entry", "Mid", "Senior"],
      title: String,
      yearsToReach: Number,
      salary: Number
    }
  ],
  relatedCareers: [ObjectId], // ref: Careers
  industryTrends: String,
  futureOutlook: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `title`, `category`, `demandLevel`

---

### 6. Certifications Collection
Online courses and certifications.

```javascript
{
  _id: ObjectId,
  title: String,
  provider: Enum["Coursera", "Udemy", "edX", "LinkedIn Learning", "Free"],
  category: String,
  skills: [String],
  duration: Number, // hours
  level: Enum["Beginner", "Intermediate", "Advanced"],
  cost: {
    amount: Number,
    currency: String
  },
  certificateIssued: Boolean,
  description: String,
  learningOutcomes: [String],
  reviews: Number, // 1-5
  reviewCount: Number,
  relatedCareers: [ObjectId], // ref: Careers
  enrollmentLink: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `provider`, `skills`, `level`, `category`

---

### 7. Mentors Collection
Career mentors available for consultation.

```javascript
{
  _id: ObjectId,
  userId: ObjectId, // ref: Users
  specialization: [String], // career fields
  yearsOfExperience: Number,
  currentPosition: String,
  currentCompany: String,
  biography: String,
  education: [
    {
      degree: String,
      field: String,
      university: String,
      year: Number
    }
  ],
  achievements: [String],
  mentorshipFocus: [String], // ["CV Review", "Interview Prep"]
  sessionRate: {
    amount: Number,
    currency: String,
    duration: Number // minutes
  },
  availability: [
    {
      dayOfWeek: Number, // 0-6
      startTime: String, // "09:00"
      endTime: String    // "17:00"
    }
  ],
  totalSessions: Number,
  averageRating: Number, // 1-5
  ratingCount: Number,
  reviews: [
    {
      studentId: ObjectId,
      rating: Number,
      comment: String,
      createdAt: Date
    }
  ],
  bankAccount: {
    accountNumber: String,
    bankName: String,
    holderName: String
  },
  isVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `userId (unique)`, `specialization`, `averageRating`, `isVerified`

---

### 8. MentorshipSessions Collection
Booking and history of mentorship sessions.

```javascript
{
  _id: ObjectId,
  mentorId: ObjectId, // ref: Mentors
  studentId: ObjectId, // ref: Users
  sessionDate: Date,
  duration: Number, // minutes
  topic: String,
  notes: String, // student's notes for mentor
  sessionNotes: String, // mentor's notes
  status: Enum["Scheduled", "Completed", "Cancelled", "Rescheduled"],
  rating: Number, // 1-5, after completion
  feedback: String,
  meetingLink: String, // Zoom/Google Meet link
  recordingLink: String, // optional
  paymentId: ObjectId, // ref: Payments
  cancellationReason: String,
  cancelledBy: Enum["Mentor", "Student"],
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `mentorId`, `studentId`, `sessionDate`, `status`

---

### 9. Payments Collection
Payment records for mentorship sessions.

```javascript
{
  _id: ObjectId,
  studentId: ObjectId, // ref: Users
  mentorId: ObjectId, // ref: Mentors
  sessionId: ObjectId, // ref: MentorshipSessions
  amount: Number,
  currency: String, // "LKR" or "USD"
  paymentMethod: Enum["Stripe", "Bank Transfer", "PayPal"],
  stripePaymentIntentId: String, // Stripe transaction ID
  status: Enum["Pending", "Completed", "Failed", "Refunded"],
  paidAt: Date,
  refundedAt: Date,
  refundReason: String,
  receiptUrl: String, // PDF receipt link
  transactionDetails: {
    cardLast4: String,
    cardBrand: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `studentId`, `mentorId`, `status`, `paidAt`, `stripePaymentIntentId (unique)`

---

### 10. Recommendations Collection
Stores ML-generated recommendations for students.

```javascript
{
  _id: ObjectId,
  studentId: ObjectId, // ref: Users
  recommendationType: Enum["University", "Career", "Certification"],
  recommendations: [
    {
      itemId: ObjectId, // University/Career/Certification ID
      score: Number, // 0-1 confidence score
      reason: String, // why recommended
      ranking: Number, // 1, 2, 3...
      matchPercentage: Number
    }
  ],
  inputData: {
    stream: String,
    zScore: Number,
    careerAmbition: String,
    budget: Number,
    preferences: Object
  },
  modelVersion: String,
  accuracy: Number, // model accuracy on test set
  generatedAt: Date,
  updatedAt: Date
}
```

**Indexes**: `studentId`, `recommendationType`, `generatedAt`

---

### 11. Feedback Collection
Student feedback on recommendations.

```javascript
{
  _id: ObjectId,
  studentId: ObjectId, // ref: Users
  recommendationId: ObjectId, // ref: Recommendations
  itemId: ObjectId, // University/Career/Certification ID
  itemType: String, // "University", "Career", "Certification"
  helpful: Boolean,
  rating: Number, // 1-5
  comment: String,
  followUpAction: Enum["Applied", "Ignored", "Bookmarked"],
  createdAt: Date
}
```

**Indexes**: `studentId`, `recommendationId`, `helpful`

---

### 12. ChatbotIntents Collection
Predefined chatbot responses.

```javascript
{
  _id: ObjectId,
  intent: String, // unique
  patterns: [String], // user input patterns
  responses: [String], // bot responses
  context: String, // category
  relatedIntents: [String],
  mlClassifier: Boolean, // should be classified by ML
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `intent (unique)`, `context`

---

## Relationships (ERD)

```
Users (1) ──── (1) StudentProfiles
  │
  ├──(1)──── (M) MentorshipSessions ────(1)──── (1) Mentors
  │                    │
  │                    └─ (M) Payments
  │
  └──(1)──── (M) Recommendations
                    │
                    └─ (M) Universities / Careers / Certifications

Universities (1)──── (M) Courses

Mentors (1)──── (M) MentorshipSessions

Careers (1)──── (M) Certifications (indirect)
```

---

## Indexing Strategy

### Performance-Critical Indexes
```
Students:     userId, alStream, zScore, careerAmbition
Universities: type, district, cutoffZScore
Courses:      universityId, stream, minimumZScore
Mentors:      specialization, averageRating
Sessions:     mentorId, studentId, sessionDate, status
Payments:     studentId, status, paidAt
```

---

## Data Validation Rules

1. **Z-Score**: Must be between 0 and 2.0
2. **Ratings**: Must be between 1 and 5
3. **Email**: Must be valid email format
4. **Budget**: Must be positive number
5. **Duration**: Must be positive integer (minutes)
6. **Employment Rate**: Must be 0-1 (percentage)

---

## Sample Data Structure

See `SAMPLE_DATA.json` for example documents for each collection.

