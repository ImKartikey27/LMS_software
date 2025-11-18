# 🐳 Docker Deployment Guide - BlueNelumbo LMS

Complete guide for containerizing and deploying the BlueNelumbo Learning Management System using Docker.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Architecture Overview](#architecture-overview)
4. [Environment Configuration](#environment-configuration)
5. [Building Docker Images](#building-docker-images)
6. [Running with Docker Compose](#running-with-docker-compose)
7. [Testing the Application](#testing-the-application)
8. [Troubleshooting](#troubleshooting)
9. [AWS Deployment Preparation](#aws-deployment-preparation)
10. [Production Considerations](#production-considerations)

---

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Docker** (v24.0 or higher)
- **Docker Compose** (v2.20 or higher)
- **Git**
- **AWS Credentials** (S3 Access Key & Secret)
- **Resend API Key** (for email notifications)

Check your Docker installation:
```bash
docker --version
docker-compose --version
```

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
cd /home/user/LMS_software
```

### 2. Set Up Environment Variables
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your actual credentials
nano .env  # or use your preferred editor
```

**Required variables to update:**
- `RESEND_API_KEY` - Your Resend API key
- `S3_ACCESS_KEY` - AWS S3 Access Key
- `S3_SECRET_ACCESS_KEY` - AWS S3 Secret Key
- `S3_BUCKET_NAME` - Your S3 bucket name
- `JWT_ACCESS_SECRET` - Strong secret for JWT (change from default!)
- `JWT_REFRESH_SECRET` - Strong secret for refresh tokens (change from default!)

### 3. Build and Run All Services
```bash
# Build all Docker images (this may take 5-10 minutes)
docker-compose build

# Start all services in detached mode
docker-compose up -d

# View logs
docker-compose logs -f
```

### 4. Access the Applications

After all services are healthy (wait ~1-2 minutes):

- **LMS Frontend (Student Portal):** http://localhost:3001
- **CMS Frontend (Admin Portal):** http://localhost:5173
- **Backend API:** http://localhost:3000
- **API Health Check:** http://localhost:3000/health
- **PostgreSQL Database:** localhost:5432

---

## 🏗️ Architecture Overview

### Services

```
┌─────────────────────────────────────────────────────────────┐
│                    Docker Network (lms-network)             │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │ CMS Frontend │  │ LMS Frontend │  │  LMS Backend │    │
│  │  React+Vite  │  │   Next.js    │  │    NestJS    │    │
│  │   (nginx)    │  │              │  │   Fastify    │    │
│  │   Port 80    │  │  Port 3000   │  │  Port 3000   │    │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘    │
│         │                  │                  │            │
│         └──────────────────┴──────────────────┘            │
│                            │                               │
│                    ┌───────▼────────┐                      │
│                    │   PostgreSQL   │                      │
│                    │   Port 5432    │                      │
│                    └────────────────┘                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
                    External Services
                    ┌──────────────┐
                    │   AWS S3     │
                    │   Resend     │
                    └──────────────┘
```

### Container Details

| Container | Image | Exposed Port | Internal Port | Purpose |
|-----------|-------|--------------|---------------|---------|
| **lms-postgres** | postgres:16-alpine | 5432 | 5432 | PostgreSQL database |
| **lms-backend** | Custom (NestJS) | 3000 | 3000 | REST API server |
| **lms-cms-frontend** | Custom (nginx) | 5173 | 80 | Admin content management |
| **lms-student-frontend** | Custom (Next.js) | 3001 | 3000 | Student learning portal |

### Volumes

- **postgres_data:** Persists PostgreSQL database data

### Networks

- **lms-network:** Bridge network connecting all services

---

## ⚙️ Environment Configuration

### .env File Structure

The `.env` file at the root contains all configuration. Here's what each variable does:

#### Database
```env
POSTGRES_USER=kartikeysangal          # PostgreSQL username
POSTGRES_PASSWORD=2011000345          # PostgreSQL password
POSTGRES_DB=blue_nelumbo              # Database name
```

#### JWT Security (⚠️ CHANGE IN PRODUCTION!)
```env
JWT_ACCESS_SECRET=<strong-random-string>
JWT_REFRESH_SECRET=<different-strong-random-string>
JWT_ACCESS_EXPIRATION=1h
JWT_REFRESH_EXPIRATION=7d
```

**Generate strong secrets:**
```bash
# Linux/Mac
openssl rand -base64 64

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"
```

#### Email Service
```env
RESEND_API_KEY=re_xxxxxxxxxxxx       # From https://resend.com
RESEND_FROM_EMAIL=no-reply@yourdomain.com
```

#### AWS S3
```env
S3_ACCESS_KEY=AKIAXXXXXXXXXXXXXXXX
S3_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxx
S3_REGION=ap-south-1
S3_BUCKET_NAME=your-bucket-name
```

---

## 🔨 Building Docker Images

### Build All Images at Once
```bash
docker-compose build
```

### Build Individual Images
```bash
# Backend only
docker-compose build backend

# CMS Frontend only
docker-compose build cms-frontend

# LMS Frontend only
docker-compose build lms-frontend
```

### Build with No Cache (Clean Build)
```bash
docker-compose build --no-cache
```

### Check Built Images
```bash
docker images | grep lms
```

---

## 🎯 Running with Docker Compose

### Start All Services
```bash
# Start in detached mode (background)
docker-compose up -d

# Start with logs visible
docker-compose up

# Start specific services
docker-compose up -d postgres backend
```

### Stop All Services
```bash
# Stop but keep containers
docker-compose stop

# Stop and remove containers
docker-compose down

# Stop and remove containers + volumes (⚠️ deletes database data!)
docker-compose down -v
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f cms-frontend
docker-compose logs -f lms-frontend
docker-compose logs -f postgres

# Last 100 lines
docker-compose logs --tail=100 backend
```

### Check Service Status
```bash
docker-compose ps
```

### Restart Services
```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart backend
```

### Execute Commands in Containers
```bash
# Access backend shell
docker-compose exec backend sh

# Run Prisma commands
docker-compose exec backend npx prisma studio
docker-compose exec backend npx prisma migrate status

# Access PostgreSQL
docker-compose exec postgres psql -U kartikeysangal -d blue_nelumbo
```

---

## 🧪 Testing the Application

### 1. Health Checks

Wait for all services to be healthy (1-2 minutes):
```bash
# Check status
docker-compose ps

# All services should show "healthy" status
# If not, check logs: docker-compose logs -f <service-name>
```

### 2. Backend API Testing

```bash
# Health endpoint
curl http://localhost:3000/health

# Create a test module (requires auth - use Postman/Insomnia)
curl -X POST http://localhost:3000/modules \
  -H "Content-Type: application/json" \
  -d '{"module_name": "Test Module", "module_rank": 1}'
```

### 3. Frontend Testing

**CMS Frontend:**
- Open http://localhost:5173
- You should see the CMS homepage
- Try uploading a module

**LMS Frontend:**
- Open http://localhost:3001
- You should see the student portal landing page
- Navigate through modules and readings

### 4. Database Testing

```bash
# Connect to PostgreSQL
docker-compose exec postgres psql -U kartikeysangal -d blue_nelumbo

# Inside PostgreSQL shell:
\dt              # List all tables
SELECT * FROM "User";
SELECT * FROM "Modules";
\q               # Exit
```

### 5. S3 Upload Testing

1. Go to CMS Frontend: http://localhost:5173
2. Click "Module Upload"
3. Upload a module with an image
4. Check your S3 bucket to verify the upload

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Port Already in Use
```bash
# Error: port 3000 is already allocated

# Find process using the port
lsof -i :3000
# or
netstat -nlp | grep 3000

# Kill the process
kill -9 <PID>

# Or change ports in docker-compose.yml
```

#### 2. Database Connection Failed
```bash
# Check if PostgreSQL is running
docker-compose ps postgres

# Check PostgreSQL logs
docker-compose logs postgres

# Verify connection string
docker-compose exec backend printenv DATABASE_URL
```

#### 3. Prisma Migration Errors
```bash
# Reset database (⚠️ deletes all data!)
docker-compose exec backend npx prisma migrate reset

# Check migration status
docker-compose exec backend npx prisma migrate status

# Manual migration
docker-compose exec backend npx prisma migrate deploy
```

#### 4. Frontend Build Fails
```bash
# Check build logs
docker-compose logs cms-frontend
docker-compose logs lms-frontend

# Rebuild without cache
docker-compose build --no-cache cms-frontend
```

#### 5. Backend Health Check Failing
```bash
# Check if backend is running
docker-compose logs backend

# Common issues:
# - Database not ready (wait 30 seconds)
# - Migration failed (check logs)
# - Missing environment variables
```

#### 6. Container Keeps Restarting
```bash
# Check logs for errors
docker-compose logs -f <service-name>

# Inspect container
docker inspect <container-name>

# Check resource usage
docker stats
```

### Clean Slate (Nuclear Option)
```bash
# Stop all containers
docker-compose down

# Remove all volumes (⚠️ deletes database!)
docker-compose down -v

# Remove all images
docker rmi $(docker images -q 'lms-*')

# Rebuild everything
docker-compose build --no-cache
docker-compose up -d
```

---

## ☁️ AWS Deployment Preparation

### Why This Docker Setup Prepares You for AWS

The current Docker configuration is designed with AWS deployment in mind:

#### Backend → AWS Lambda (Future)
- **Current:** Standard Node.js container
- **AWS Ready:** Will add `@vendia/serverless-express` for Lambda adapter
- **No Code Changes Needed:** Just add Lambda handler wrapper

#### Frontends → AWS App Runner
- **Current:** Production-ready containers with health checks
- **AWS Ready:** Can push directly to ECR and deploy to App Runner
- **Works As-Is:** Same Dockerfiles will be used

#### Database → AWS RDS
- **Current:** PostgreSQL in Docker
- **Migration:** Simple connection string change to RDS endpoint
- **Prisma Ready:** Migrations will work identically

### Next Steps for AWS

1. **Test Locally First** (You are here!)
   - Ensure all services work
   - Verify S3 uploads
   - Test database migrations
   - Validate API endpoints

2. **AWS Infrastructure Setup**
   - Create RDS PostgreSQL instance
   - Set up ECR repositories (3 repos)
   - Configure VPC and security groups
   - Set up Secrets Manager

3. **Backend Lambda Deployment**
   - Install serverless packages
   - Create Lambda function from container
   - Set up API Gateway
   - Configure RDS access

4. **Frontend App Runner Deployment**
   - Push images to ECR
   - Create App Runner services
   - Configure auto-scaling
   - Set up custom domains

---

## 🔒 Production Considerations

### Security

- [ ] Change default JWT secrets to strong random values
- [ ] Use environment-specific `.env` files
- [ ] Enable HTTPS/TLS (use AWS ALB or CloudFront)
- [ ] Implement rate limiting on API endpoints
- [ ] Use AWS Secrets Manager instead of .env files
- [ ] Enable Docker secret scanning
- [ ] Regular security updates for base images

### Performance

- [ ] Enable PostgreSQL query logging and optimization
- [ ] Configure CDN (CloudFront) for static assets
- [ ] Implement Redis caching (optional)
- [ ] Use multi-region S3 buckets for global access
- [ ] Enable database connection pooling (RDS Proxy)
- [ ] Configure auto-scaling policies

### Monitoring

- [ ] Set up CloudWatch for logs and metrics
- [ ] Configure health check alerts
- [ ] Implement application performance monitoring (APM)
- [ ] Track database performance metrics
- [ ] Set up error tracking (Sentry, etc.)

### Backup & Recovery

- [ ] Automated RDS snapshots
- [ ] S3 versioning and lifecycle policies
- [ ] Database backup strategy
- [ ] Disaster recovery plan
- [ ] Point-in-time recovery setup

---

## 📚 Additional Resources

### Docker Commands Cheat Sheet
```bash
# View all containers (running and stopped)
docker ps -a

# View all images
docker images

# Remove unused containers
docker container prune

# Remove unused images
docker image prune

# View container resource usage
docker stats

# View container logs
docker logs <container-name>

# Execute command in container
docker exec -it <container-name> sh
```

### Docker Compose Cheat Sheet
```bash
# Validate compose file
docker-compose config

# Pull latest images
docker-compose pull

# Build images
docker-compose build

# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Scale service
docker-compose up -d --scale backend=3
```

---

## 🎯 Summary

You now have a fully containerized LMS application with:

✅ **3 Docker images** (backend, CMS frontend, LMS frontend)
✅ **PostgreSQL database** with persistent storage
✅ **Automated migrations** on backend startup
✅ **Health checks** for all services
✅ **Production-ready** multi-stage builds
✅ **AWS deployment ready** architecture

**Next Steps:**
1. Test locally with `docker-compose up -d`
2. Verify all functionality works
3. Proceed with AWS deployment planning

---

## 📞 Support

If you encounter issues:
1. Check logs: `docker-compose logs -f`
2. Review troubleshooting section above
3. Verify environment variables in `.env`
4. Ensure all services are healthy: `docker-compose ps`

---

**Happy Dockerizing! 🚀**
