# Deployment Guide

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database backups created
- [ ] SSL certificates installed
- [ ] CDN configured
- [ ] Error logging configured
- [ ] Monitoring setup
- [ ] Load balancer configured
- [ ] Database indices created
- [ ] Security headers configured
- [ ] Rate limiting enabled

---

## Deployment Options

### Option 1: Docker + AWS (Recommended)

#### 1. Create Docker Images

**Backend Dockerfile**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

**ML Engine Dockerfile**
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5001

CMD ["gunicorn", "--bind", "0.0.0.0:5001", "app:app"]
```

**Frontend Dockerfile**
```dockerfile
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### 2. Push to ECR

```bash
aws ecr create-repository --repository-name university-finder-backend
aws ecr create-repository --repository-name university-finder-ml
aws ecr create-repository --repository-name university-finder-frontend

docker tag university-finder-backend:latest [ACCOUNT_ID].dkr.ecr.[REGION].amazonaws.com/university-finder-backend:latest
docker push [ACCOUNT_ID].dkr.ecr.[REGION].amazonaws.com/university-finder-backend:latest

# Repeat for ML and Frontend
```

#### 3. Deploy to ECS Cluster

```bash
# Create ECS cluster
aws ecs create-cluster --cluster-name university-finder-prod

# Create task definitions
aws ecs register-task-definition --cli-input-json file://backend-task-def.json
aws ecs register-task-definition --cli-input-json file://ml-task-def.json
aws ecs register-task-definition --cli-input-json file://frontend-task-def.json

# Create services
aws ecs create-service --cluster university-finder-prod \
  --service-name backend \
  --task-definition backend:1 \
  --desired-count 2 \
  --load-balancers targetGroupArn=[ARN],containerName=backend,containerPort=5000
```

### Option 2: Heroku Deployment

#### Backend
```bash
cd backend
heroku create university-finder-api
heroku config:set JWT_SECRET=your-secret
heroku config:set MONGODB_URI=your-mongodb-uri
git push heroku main
```

#### Frontend
```bash
cd frontend
npm run build
# Use Vercel or Netlify for frontend
```

### Option 3: On-Premises (Virtual Machines)

#### Setup Server
```bash
# Update system
sudo apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt update && sudo apt install -y mongodb-org
sudo systemctl start mongod && sudo systemctl enable mongod

# Install Python
sudo apt install -y python3 python3-pip

# Install Nginx
sudo apt install -y nginx
sudo systemctl start nginx && sudo systemctl enable nginx
```

#### Deploy Backend
```bash
cd backend
npm install --only=production
npm start &  # Run in background or use PM2
```

#### Deploy ML Engine
```bash
cd ml-engine
pip install -r requirements.txt
python app.py &  # Run in background or use Gunicorn
```

#### Configure Nginx
```nginx
upstream backend {
    server localhost:5000;
}

upstream ml_engine {
    server localhost:5001;
}

server {
    listen 80;
    server_name api.universityfinder.com;

    location /api {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /ml {
        proxy_pass http://ml_engine;
        proxy_set_header Host $host;
    }
}

server {
    listen 80;
    server_name universityfinder.com;

    root /var/www/university-finder-frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### SSL Certificate (Let's Encrypt)
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d api.universityfinder.com -d universityfinder.com
```

---

## Environment Configuration

### Production Environment Variables

```env
# Backend
NODE_ENV=production
PORT=5000
API_BASE_URL=https://api.universityfinder.com
FRONTEND_URL=https://universityfinder.com
MONGODB_URI=mongodb+srv://prod-user:password@cluster.mongodb.net/university-finder?retryWrites=true&w=majority
JWT_SECRET=[Generate 32+ char random string]
JWT_REFRESH_SECRET=[Generate 32+ char random string]
BCRYPT_ROUNDS=12
REDIS_URL=redis://redis-prod:6379
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLIC_KEY=pk_live_...
SENDGRID_API_KEY=SG...
ML_ENGINE_URL=https://ml.universityfinder.com

# ML Engine
FLASK_ENV=production
FLASK_PORT=5001
```

---

## Database Setup

### MongoDB Atlas Production Cluster

1. Create M5 or M10 cluster (minimum)
2. Enable automated backups (daily)
3. Configure IP whitelist
4. Create read-only user for backups
5. Enable encryption at rest
6. Configure VPC peering with application servers

### Backup Strategy

```bash
# Monthly backup script
#!/bin/bash
DATE=$(date +%Y%m%d)
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/university-finder" \
  --out=/backups/university-finder-$DATE

# Upload to S3
aws s3 cp /backups/university-finder-$DATE s3://backups-bucket/
```

---

## Monitoring & Logging

### Application Monitoring

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start src/index.js --name "backend" --instances max --exec-mode cluster
pm2 start app.py --name "ml-engine"

# Monitor
pm2 monit

# View logs
pm2 logs backend
```

### Error Tracking (Sentry)

```javascript
// Backend setup
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});

app.use(Sentry.Handlers.errorHandler());
```

### Performance Monitoring (New Relic)

```javascript
require('newrelic');
// Add at the very top of index.js
```

### Logging (Winston)

```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

---

## Performance Optimization

### Frontend
- Minify and compress bundles (Webpack)
- Enable HTTP/2
- Use CDN for static assets (CloudFront)
- Implement service workers for offline support

### Backend
- Enable gzip compression
- Use Redis for caching (session, DB queries)
- Implement database query optimization
- Use connection pooling

### Database
- Create indices on frequently queried fields
- Archive old data
- Use sharding for large collections

---

## Security Hardening

### Network Security
```bash
# UFW Firewall (Ubuntu)
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### HTTPS/TLS
- Use TLS 1.3 minimum
- Strong cipher suites only
- HSTS headers enabled

### Application Security
- Helmet.js for security headers
- CORS configured to specific origins
- Rate limiting enabled
- Input validation on all endpoints
- SQL injection prevention (using ODM)
- XSS protection

### Data Security
- All sensitive data encrypted
- PII encrypted at rest
- Regular security audits
- Penetration testing (quarterly)

---

## Scaling Strategy

### Horizontal Scaling
```
Load Balancer
    ↓
┌───┴───┬───────┬────────┐
│       │       │        │
Backend Backend Backend  Backend
Instances (4+)
```

### Vertical Scaling
- Upgrade instance type as traffic grows
- Increase database storage
- Increase cache size

### Auto-scaling Rules
- Scale up: >70% CPU or memory
- Scale down: <30% CPU and memory
- Min instances: 2
- Max instances: 10

---

## CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run lint

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to AWS
        run: |
          aws s3 cp frontend/dist s3://my-bucket/ --recursive
          aws cloudfront create-invalidation --distribution-id E123 --paths "/*"
```

---

## Disaster Recovery

### Recovery Time Objectives (RTO)
- API: 15 minutes
- Frontend: 5 minutes
- Database: 1 hour

### Recovery Point Objectives (RPO)
- Database: 1 hour (hourly backups)
- Code: Immediate (Git)
- Secrets: Immediate (Vault)

### Backup Verification
```bash
# Monthly test restore
mongorestore --uri="mongodb+srv://test-user:pass@test-cluster.mongodb.net/university-finder-test" \
  /backups/university-finder-latest
```

---

## Post-Deployment Checklist

- [ ] All services health checks passing
- [ ] Database replication verified
- [ ] SSL certificate valid
- [ ] Monitoring alerts configured
- [ ] Backup jobs running
- [ ] CDN cache invalidated
- [ ] DNS propagated
- [ ] Smoke tests passed
- [ ] User access verified
- [ ] Performance baselines recorded

