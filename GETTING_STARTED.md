# Getting Started - Step-by-Step Setup Guide

## Phase 1: Prerequisites Installation (15 minutes)

### Step 1: Install Node.js & npm
- Download from [nodejs.org](https://nodejs.org)
- Verify installation:
  ```bash
  node --version  # Should show v18+
  npm --version   # Should show 8+
  ```

### Step 2: Install Python 3.9+
- Download from [python.org](https://www.python.org/downloads/)
- Verify installation:
  ```bash
  python --version  # Should show 3.9+
  ```

### Step 3: Install Git
- Download from [git-scm.com](https://git-scm.com)
- Verify installation:
  ```bash
  git --version
  ```

### Step 4: Setup MongoDB Atlas Account
1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Sign up for free account
3. Create a cluster (M0 free tier)
4. Create database user
5. Whitelist your IP
6. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/...`

### Step 5: Setup Stripe Account
1. Go to [stripe.com](https://stripe.com)
2. Create account
3. Get test API keys
4. Save `Publishable Key` and `Secret Key`

---

## Phase 2: Backend Setup (20 minutes)

### Step 1: Navigate to Backend
```bash
cd university-finder-app/backend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Create Environment File
```bash
# Copy the example (content shown below)
cp CONFIG.md .env

# Edit .env and add:
MONGODB_URI=mongodb+srv://your-user:your-pass@cluster.mongodb.net/university-finder?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-min-32-chars-very-strong-key
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-chars-very-strong-key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key_here
```

### Step 4: Create and Configure .env File
Create a `.env` file in the `backend` directory with the following content:
```env
# Server Configuration
NODE_ENV=development
PORT=5000
API_BASE_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000

# Database (MongoDB Atlas)
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.mongodb.net/university-finder?retryWrites=true&w=majority
MONGODB_DB_NAME=university-finder

# JWT Secrets
JWT_SECRET=your-super-secret-jwt-key-min-32-chars-very-strong-key-12345678
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-chars-very-strong-key-87654321

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Step 5: Start Backend Server
```bash
# Option 1: Using node directly
node src/index.js

# Option 2: Using npm with auto-reload (requires nodemon)
npm run dev

# Server starts on http://localhost:5000
```

### Step 5: Test Backend
```bash
# In another terminal, test health endpoint
curl http://localhost:5000/health

# Expected response:
# {
#   "success": true,
#   "message": "Server is running",
#   "timestamp": "2026-01-28T...",
#   "environment": "development"
# }
```

---

## Phase 3: ML Engine Setup (15 minutes)

### Step 1: Navigate to ML Engine
```bash
cd ../ml-engine
```

### Step 2: Create Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
# Install from requirements.txt
pip install -r requirements.txt

# Note: If you encounter Windows compiler errors, the simplified requirements.txt
# only includes pre-built wheel packages for Windows compatibility
```

### Step 4: Start ML Server
```bash
# Make sure virtual environment is activated
python app.py

# Server starts on http://localhost:5001
# You should see the startup banner
```

### Step 5: Test ML Engine
```bash
# In another terminal, test health endpoint
curl http://localhost:5001/health

# Expected response (Flask returns JSON):
# {"success":true,"message":"ML Engine is running"}
```

---

## Phase 4: Frontend Setup (15 minutes)

### Step 1: Navigate to Frontend
```bash
cd ../frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Create Environment File
```bash
cp .env.example .env

# Edit .env and add:
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

### Step 4: Start Frontend Server
```bash
npm run dev

# Frontend starts on http://localhost:3000
```

### Step 5: Test Frontend
```bash
# Open browser and visit:
http://localhost:3000

# You should see the login page
```

---

## Phase 5: First Steps in Application (10 minutes)

### Step 1: Register a Student Account
1. Open http://localhost:3000
2. Click "Register here"
3. Fill in details:
   - Email: test@example.com
   - Password: TestPass123!
   - First Name: John
   - Last Name: Doe
4. Click Register
5. You should be redirected to login

### Step 2: Login
1. Email: test@example.com
2. Password: TestPass123!
3. Click Sign in

### Step 3: View Dashboard
1. You should see the dashboard page
2. This is where future features will be built

### Step 4: Test API Endpoints
```bash
# Get your token from browser localStorage
# DevTools → Application → Local Storage → accessToken

# Test protected endpoint
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/v1/auth/me
```

---

## Phase 6: Database Setup (10 minutes)

### Step 1: Create Sample Data
```bash
# Connect to your MongoDB and run:
use university-finder

# Insert sample universities
db.universities.insertMany([
  {
    "name": "Colombo University",
    "type": "Government",
    "location": "Colombo 03",
    "district": "Colombo",
    "cutoffZScore": 1.5,
    "scholarshipsAvailable": true,
    "averageRating": 4.5,
    "ratingCount": 150
  },
  {
    "name": "Kandy University",
    "type": "Government",
    "location": "Kandy",
    "district": "Kandy",
    "cutoffZScore": 1.3,
    "scholarshipsAvailable": true,
    "averageRating": 4.3,
    "ratingCount": 120
  }
])

# Insert sample careers
db.careers.insertMany([
  {
    "title": "Software Engineer",
    "category": "Technology",
    "demandLevel": "High",
    "averageSalary": {
      "junior": 500000,
      "mid": 900000,
      "senior": 1500000,
      "currency": "LKR"
    },
    "requiredSkills": ["JavaScript", "React", "Node.js", "SQL"],
    "preferredSkills": ["TypeScript", "AWS", "Docker"]
  },
  {
    "title": "Data Scientist",
    "category": "Technology",
    "demandLevel": "High",
    "averageSalary": {
      "junior": 600000,
      "mid": 1000000,
      "senior": 1600000,
      "currency": "LKR"
    },
    "requiredSkills": ["Python", "SQL", "Statistics", "Machine Learning"],
    "preferredSkills": ["TensorFlow", "Spark", "AWS"]
  }
])
```

### Step 2: Verify Data in MongoDB Atlas
1. Go to MongoDB Atlas Dashboard
2. Click "Collections"
3. You should see your inserted data

---

## Phase 7: Development Workflow (Ongoing)

### Running All Services

**Terminal 1: Backend**
```bash
cd backend
npm run dev
```

**Terminal 2: ML Engine**
```bash
cd ml-engine
source venv/bin/activate  # Windows: venv\Scripts\activate
python app.py
```

**Terminal 3: Frontend**
```bash
cd frontend
npm run dev
```

### Making Changes

#### Backend Changes
1. Edit file in `backend/src/`
2. Server auto-reloads with nodemon
3. Test endpoint with curl or Postman

#### Frontend Changes
1. Edit file in `frontend/src/`
2. Browser auto-reloads (Vite)
3. Check console for errors

#### ML Changes
1. Edit file in `ml-engine/`
2. Restart Flask server
3. Test endpoint with curl

### Debugging

**Browser DevTools**
```
F12 → Console → Check for errors
F12 → Network → Check API calls
F12 → Application → Check localStorage/auth
```

**Backend Logs**
```bash
# All logs printed to console
# Look for error messages
npm run dev
```

**ML Logs**
```bash
# Check Flask console output
python app.py
```

---

## Phase 8: Building APIs (Example)

### Create New API Endpoint

#### 1. Create Controller
```javascript
// backend/src/controllers/universityController.js
export const getUniversities = async (req, res) => {
  try {
    const universities = await University.find();
    return res.status(200).json({
      success: true,
      data: universities
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
```

#### 2. Create Route
```javascript
// backend/src/routes/universityRoutes.js
import { getUniversities } from '../controllers/universityController.js';

const router = express.Router();
router.get('/', authenticate, getUniversities);

export default router;
```

#### 3. Add Route to Main App
```javascript
// backend/src/index.js
import universityRoutes from './routes/universityRoutes.js';
app.use('/api/v1/universities', universityRoutes);
```

#### 4. Test Endpoint
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/v1/universities
```

---

## Phase 9: Common Issues & Solutions

### Issue: Port Already in Use
```bash
# Find process using port
lsof -i :5000          # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill process
kill -9 PID            # Mac/Linux
taskkill /PID PID /F   # Windows
```

### Issue: MongoDB Connection Failed
```
Check:
1. MongoDB Atlas cluster is running
2. IP is whitelisted in Atlas
3. Connection string is correct
4. Database user exists
5. Password is correct
```

### Issue: CORS Error
```
Error: Access to XMLHttpRequest blocked by CORS
Solution:
1. Check CORS_ORIGINS in .env
2. Should include http://localhost:3000
3. Restart backend server
```

### Issue: JWT Token Expired
```
Error: Invalid or expired token
Solution:
1. Clear localStorage in browser
2. Login again
3. New token will be created
```

### Issue: ML Engine Not Responding
```
Error: Cannot reach ML Engine
Solution:
1. Check if Python server is running
2. Verify ML_ENGINE_URL in .env
3. Check if port 5001 is open
4. Restart ML server
```

---

## Phase 10: Next Steps

### Short Term (Week 1)
- [ ] Setup complete development environment
- [ ] Create student profiles
- [ ] Add university data
- [ ] Test authentication flow
- [ ] Build dashboard UI

### Medium Term (Week 2-3)
- [ ] Implement recommendation APIs
- [ ] Build ML model training
- [ ] Create mentorship booking system
- [ ] Implement payment processing
- [ ] Build admin panel

### Long Term (Month 2)
- [ ] Deploy to production
- [ ] Implement chatbot
- [ ] Add CV generator
- [ ] Performance optimization
- [ ] Security hardening

---

## Testing Credentials

### Test Student Account
```
Email: student@example.com
Password: StudentPass123!
```

### Test Mentor Account
```
Email: mentor@example.com
Password: MentorPass123!
```

### Test Admin Account
```
Email: admin@example.com
Password: AdminPass123!
```

---

## Useful Tools

- **Postman** - API testing: [postman.com](https://postman.com)
- **MongoDB Compass** - Database GUI: [mongodb.com/products/compass](https://www.mongodb.com/products/compass)
- **VS Code** - Code editor: [code.visualstudio.com](https://code.visualstudio.com)
- **Git Desktop** - Git GUI: [desktop.github.com](https://desktop.github.com)

---

## Getting Help

1. **Check Logs** - Look at console output for errors
2. **Read Documentation** - See `/docs` folder
3. **Search Issues** - GitHub issues for solutions
4. **Ask Community** - Stack Overflow, Reddit, Discord

---

**Congratulations! Your development environment is ready!** 🎉

Start building amazing features! 🚀
