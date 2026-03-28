# Backend Configuration

## Environment Variables Template

Create a `.env` file in the backend directory with the following values:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
API_BASE_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/university-finder?retryWrites=true&w=majority
MONGODB_DB_NAME=university-finder

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars-very-strong-key
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-chars-very-strong-key

# Authentication
BCRYPT_ROUNDS=10

# Redis (for caching and sessions)
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=optional-redis-password

# Stripe (Payment)
STRIPE_SECRET_KEY=sk_test_your_test_key_here
STRIPE_PUBLIC_KEY=pk_test_your_test_key_here
STRIPE_WEBHOOK_SECRET=whsec_test_your_webhook_secret

# Email Service (SendGrid)
SENDGRID_API_KEY=SG.your-sendgrid-api-key
SENDGRID_FROM_EMAIL=noreply@universityfinder.com
SENDGRID_FROM_NAME=University Finder

# ML Engine
ML_ENGINE_URL=http://localhost:5001
ML_ENGINE_API_KEY=your-ml-engine-api-key

# Cloudinary (Image Upload)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Logging
LOG_LEVEL=debug
LOG_FILE=logs/app.log

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Session
SESSION_SECRET=your-session-secret-key
SESSION_TIMEOUT=24h

# OpenAI (for advanced chatbot)
OPENAI_API_KEY=sk-your-openai-key-here

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# SMS Service (optional)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890
```

## Environment by Stage

### Development (.env.development)
- NODE_ENV=development
- DEBUG=true
- Localhost URLs
- Test MongoDB instance

### Production (.env.production)
- NODE_ENV=production
- DEBUG=false
- HTTPS URLs
- Production MongoDB instance
- All secrets from secure storage

### Testing (.env.test)
- NODE_ENV=test
- Test database (test-db or in-memory)
- Mock external services

---

## Server Configuration

```javascript
// Backend runs on port 5000 by default
// ML Engine runs on port 5001
// Redis runs on port 6379
```

---

## Security Best Practices

1. **Never commit .env files** - Add to .gitignore
2. **Rotate secrets** regularly in production
3. **Use environment variables** for all sensitive data
4. **Keep dependencies updated** - Run `npm audit` regularly
5. **Enable HTTPS** in production
6. **Set secure CORS origins** - Not "*"
7. **Rate limit endpoints** - Especially auth and payment

---

## First-Time Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file with your configurations

3. Start MongoDB Atlas cluster

4. Start Redis server:
   ```bash
   redis-server
   ```

5. Start ML Engine (Python):
   ```bash
   cd ../ml-engine
   python app.py
   ```

6. Start backend:
   ```bash
   npm run dev
   ```

Server will run on http://localhost:5000

