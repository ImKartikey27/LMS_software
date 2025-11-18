# LMS Backend - Technical Documentation

A high-performance Learning Management System (LMS) backend built with NestJS and Fastify, designed for AWS Lambda deployment.

## Table of Contents
- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Database Schema](#database-schema)
- [API Modules](#api-modules)
- [Configuration](#configuration)
- [File Upload System](#file-upload-system)
- [Authentication Flow](#authentication-flow)
- [Development](#development)
- [AWS Lambda Deployment](#aws-lambda-deployment)

---

## Overview

The LMS backend manages educational content including modules, readings, learning objectives, subtopics, practice questions, exam-level questions, and mock exams. Built with performance and scalability in mind for serverless deployment.

---

## Tech Stack

### Core Framework
- **NestJS** (v11.x) - Progressive Node.js framework
- **Fastify** - High-performance HTTP server (@nestjs/platform-fastify)
- **TypeScript** (v5.7.3) - Type-safe development
- **Node.js** - ES2023 target

### Database & ORM
- **PostgreSQL** - Primary database
- **Prisma ORM** (v6.18.0) - Type-safe database client with migrations

### Authentication & Security
- **Passport.js** - Authentication middleware
  - JWT Strategy (Access Token: 1h, Refresh Token: 7d)
  - Local Strategy
- **Bcrypt** (v6.x) - Password hashing
- **@fastify/cookie** - Cookie-based token storage

### Cloud Services
- **AWS S3** - File storage
  - SDK: `@aws-sdk/client-s3` (v3.931.0)
  - Pre-signed URLs: `@aws-sdk/s3-request-presigner`
  - Region: `ap-south-1`
  - Bucket: `bluenelumbo-dev-storage`
- **Resend** - Email delivery service
  - OTP verification emails
  - Password reset emails

### File Upload
- **@fastify/multipart** (v9.3.0) - Multipart form data handling
  - Max file size: 100MB
  - Streamed uploads (no local file system dependency)

### Validation
- **class-validator** (v0.14.2) - DTO validation
- **class-transformer** (v0.5.1) - Object transformation

---

## Architecture

### Module Structure

```
src/
├── common/                      # Shared enums and types
│   ├── difficulty.enum.ts      # LEVEL_1 to LEVEL_10
│   └── mockExamPaper.enum.ts   # PAPER_1, PAPER_2
│
├── modules/
│   ├── auth/                   # Authentication & Authorization
│   │   ├── decorators/
│   │   │   └── current-user.decorator.ts
│   │   ├── dto/
│   │   │   ├── login.dto.ts
│   │   │   └── register.dto.ts
│   │   ├── guards/
│   │   │   └── jwt-auth.guard.ts
│   │   ├── strategies/
│   │   │   ├── jwt.strategy.ts
│   │   │   └── local.strategy.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   │
│   ├── modules/                # Course Modules
│   │   ├── dto/create.dto.ts
│   │   ├── modules.controller.ts
│   │   ├── modules.service.ts
│   │   └── modules.module.ts
│   │
│   ├── reading/                # Reading Materials
│   │   ├── dto/createReading.dto.ts
│   │   ├── reading.controller.ts
│   │   ├── reading.service.ts
│   │   └── reading.module.ts
│   │
│   ├── los/                    # Learning Objectives
│   │   ├── dto/createLos.dto.ts
│   │   ├── los.controller.ts
│   │   ├── los.service.ts
│   │   └── los.module.ts
│   │
│   ├── subtopic/               # Subtopics with PDF Notes
│   │   ├── dto/createSubTopic.dto.ts
│   │   ├── subtopic.controller.ts
│   │   ├── subtopic.service.ts
│   │   └── subtopic.module.ts
│   │
│   ├── practicequestions/      # Practice Questions
│   │   ├── dto/createPracticeQuestions.dto.ts
│   │   ├── practicequestions.controller.ts
│   │   ├── practicequestions.service.ts
│   │   └── practicequestions.module.ts
│   │
│   ├── examlevel/
│   │   └── examlevelquestions/ # Exam-Level Questions
│   │       ├── examlevelquestions.controller.ts
│   │       ├── examlevelquestions.service.ts
│   │       └── examlevelquestions.module.ts
│   │
│   ├── mocklevel/
│   │   ├── mockexam/           # Mock Exam Management
│   │   │   ├── dto/create.dto.ts
│   │   │   ├── mockexam.controller.ts
│   │   │   ├── mockexam.service.ts
│   │   │   └── mockexam.module.ts
│   │   └── mockquestions/      # Mock Exam Questions
│   │       ├── dto/createMockQuestions.dto.ts
│   │       ├── mockquestions.controller.ts
│   │       ├── mockquestions.service.ts
│   │       └── mockquestions.module.ts
│   │
│   ├── upload/                 # File Upload Service
│   │   ├── config/upload.config.ts
│   │   ├── upload.controller.ts
│   │   ├── upload.service.ts
│   │   └── upload.module.ts
│   │
│   └── users/                  # User Management
│       ├── dto/create-user.dto.ts
│       ├── users.controller.ts
│       ├── users.services.ts
│       └── users.module.ts
│
├── prisma/                     # Database Module
│   ├── prisma.service.ts
│   └── prisma.module.ts
│
├── app.controller.ts
├── app.module.ts
└── main.ts                     # Application Bootstrap
```

---

## Database Schema

### Content Hierarchy
```
Modules (module_name, module_rank, module_img)
  └── Readings (reading_name, reading_rank, reading_img)
      └── Los (los_name, los_rank)
          └── SubTopic (subtopic_name, subtopic_rank, notes_file_key)
              ├── PracticeQuestions
              └── ExamLevelQuestions
```

### Key Models

#### User Management
```prisma
model User {
  id                  String    @id @default(uuid())
  email               String    @unique
  password            String
  refreshToken        String?
  isEmailVerified     Boolean   @default(false)
  forgetPass          String?
  forgetPassExpiry    DateTime?
  role                Role      @default(STUDENT)
}

model EmailVerification {
  id        String    @id @default(uuid())
  email     String    @unique
  otp       String
  expiry    DateTime
}

enum Role {
  STUDENT
  INSTRUCTOR
  ADMIN
}
```

#### Content Models
```prisma
model Modules {
  module_id     String    @id @default(uuid())
  module_name   String
  module_rank   Int
  module_img    String?
  readings      Reading[]
}

model Reading {
  reading_id    String    @id @default(uuid())
  reading_name  String
  reading_rank  Int       @unique
  reading_img   String?
  moduleId      String
  module        Modules   @relation(fields: [moduleId], ...)
  los           Los[]
}

model Los {
  los_id        String      @id @default(uuid())
  los_name      String
  los_rank      Int
  readingId     String
  reading       Reading     @relation(fields: [readingId], ...)
  subtopics     SubTopic[]
}

model SubTopic {
  subtopic_id         String              @id @default(uuid())
  subtopic_name       String
  subtopic_rank       Int
  notes_file_key      String
  losId               String
  los                 Los                 @relation(fields: [losId], ...)
  practiceQuestions   PracticeQuestions[]
  examLevelQuestions  ExamLevelQuestions[]
}
```

#### Question Models
```prisma
model PracticeQuestions {
  practice_ques_id  String      @id @default(uuid())
  question          Json        // { question_txt, question_img_key[] }
  options           Json        // { option_A_txt, option_A_img_key, ... }
  correct_option    String[]    // Multiple correct answers support
  difficulty        Difficulty  // LEVEL_1 to LEVEL_10
  subTopicId        String
  subtopic          SubTopic    @relation(fields: [subTopicId], ...)
}

model ExamLevelQuestions {
  exam_ques_id      String      @id @default(uuid())
  question          Json
  options           Json
  correct_option    String[]
  difficulty        Difficulty
  subTopicId        String
  subtopic          SubTopic    @relation(fields: [subTopicId], ...)
}

model MockExam {
  mock_exam_id      String          @id @default(uuid())
  mock_exam_name    String          @unique
  paper             mockExamPaper   // PAPER_1, PAPER_2
  max_time_sec      Int
  questions         MockQuestions[]
}

model MockQuestions {
  mock_ques_id      String      @id @default(uuid())
  question          Json
  options           Json
  correct_option    String[]
  difficulty        Difficulty
  moduleId          String
  module            Modules     @relation(fields: [moduleId], ...)
  mockExamId        String
  mockExam          MockExam    @relation(fields: [mockExamId], ...)
}
```

#### JSON Field Structures
```typescript
// Question structure
{
  question_txt: string,
  question_img_key: string[]  // S3 keys for images
}

// Options structure
{
  option_A_txt: string,
  option_A_img_key: string,
  option_B_txt: string,
  option_B_img_key: string,
  option_C_txt: string,
  option_C_img_key: string,
  option_D_txt: string,
  option_D_img_key: string
}
```

### Database Features
- **Cascade Deletions**: Enabled on all foreign keys
- **Unique Constraints**: Rank fields within parent entities
- **Indexed Fields**: `moduleId`, `readingId`, `losId`, `subTopicId` for performance
- **Connection Pooling**: Configured for serverless environments

---

## API Modules

### 1. Auth Module
**Endpoints:**
- `POST /auth/register` - User registration with email verification
- `POST /auth/login` - Login with JWT tokens
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user
- `POST /auth/verify-email` - Verify email with OTP
- `POST /auth/forget-password` - Request password reset
- `POST /auth/reset-password` - Reset password with OTP

**Features:**
- JWT-based authentication (access + refresh tokens)
- Cookie-based token storage
- Email verification with OTP (5-minute expiry)
- Password reset flow
- Role-based access control (STUDENT, INSTRUCTOR, ADMIN)

### 2. Modules Module
**Endpoints:**
- `POST /modules` - Create course module (with image upload)
- `GET /modules` - Get all modules
- `GET /modules/:moduleId` - Get module by ID
- `PUT /modules/:moduleId` - Update module
- `DELETE /modules/:moduleId` - Delete module

### 3. Reading Module
**Endpoints:**
- `POST /reading` - Create reading material (with image upload)
- `GET /reading` - Get all readings
- `GET /reading/module/:moduleId` - Get readings by module
- `PUT /reading/:readingId` - Update reading
- `DELETE /reading/:readingId` - Delete reading

### 4. LOS Module
**Endpoints:**
- `POST /los` - Create learning objective
- `GET /los` - Get all learning objectives
- `GET /los/:readingId` - Get LOS by reading
- `PUT /los/:losId` - Update LOS
- `DELETE /los/:losId` - Delete LOS

### 5. Subtopic Module
**Endpoints:**
- `POST /subtopic` - Create subtopic (with PDF upload)
- `GET /subtopic` - Get all subtopics
- `GET /subtopic/:losId` - Get subtopics by LOS
- `POST /subtopic/notes` - Get PDF notes by subtopic

**File Upload Example:**
```typescript
// Multipart form data processing
for await (const part of req.parts()) {
  if (part.type === 'file' && part.fieldname === 'file') {
    pdfFile = part;
  } else if (part.type === 'field') {
    fields[part.fieldname] = part.value;
  }
}
```

### 6. Practice Questions Module
**Endpoints:**
- `POST /practicequestions` - Create practice question (with image upload)
- `GET /practicequestions` - Get all practice questions
- `GET /practicequestions/:subTopicId` - Get questions by subtopic
- `DELETE /practicequestions/:id` - Delete question

### 7. Exam Level Questions Module
**Endpoints:**
- `POST /examlevelquestions` - Create exam question (with image upload)
- `GET /examlevelquestions` - Get all exam questions
- `GET /examlevelquestions/:subTopicId` - Get questions by subtopic
- `DELETE /examlevelquestions/:id` - Delete question

### 8. Mock Exam Module
**Endpoints:**
- `POST /mockexam` - Create mock exam
- `GET /mockexam` - Get all mock exams
- `GET /mockexam/:mockExamId` - Get mock exam by ID
- `DELETE /mockexam/:mockExamId` - Delete mock exam

### 9. Mock Questions Module
**Endpoints:**
- `POST /mockquestions` - Create mock question (with image upload)
- `GET /mockquestions` - Get all mock questions
- `GET /mockquestions/:mockExamId` - Get questions by mock exam
- `DELETE /mockquestions/:id` - Delete question

### 10. Upload Module
**Endpoints:**
- `POST /upload/presigned-url` - Generate pre-signed URL for S3 upload

**Upload Configurations:**
```typescript
SUBTOPIC_NOTES: {
  maxFileSize: 10MB,
  allowedTypes: ['application/pdf']
}

MODULE_IMAGE / READING_IMAGE / QUESTION_IMAGE / OPTION_IMAGE: {
  maxFileSize: 5MB,
  allowedTypes: ['image/jpeg', 'image/png', 'image/webp']
}

USER_AVATAR: {
  maxFileSize: 2MB,
  allowedTypes: ['image/jpeg', 'image/png']
}
```

---

## Configuration

### Environment Variables
```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/database?schema=public"

# JWT
JWT_ACCESS_SECRET="your-access-secret"
JWT_REFRESH_SECRET="your-refresh-secret"

# AWS S3
S3_ACCESS_KEY="AKIAUYT6WEQKRB5JNA6B"
S3_SECRET_ACCESS_KEY="your-secret-key"
S3_REGION="ap-south-1"
S3_BUCKET_NAME="bluenelumbo-dev-storage"

# Email Service
RESEND_API_KEY="re_your-api-key"
RESEND_FROM_EMAIL="no-reply@kartikeyx.me"

# Application
PORT=3000
NODE_ENV=development
```

### TypeScript Configuration
```json
{
  "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "target": "ES2023",
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "strictNullChecks": true,
    "outDir": "./dist"
  }
}
```

---

## File Upload System

### Flow
1. Client sends multipart form data to endpoint
2. `UploadService` validates file type and size
3. File is streamed directly to S3 (UUID-based key)
4. S3 file key is stored in database
5. Pre-signed URLs generated on-demand for secure access

### S3 Structure
```
s3://bluenelumbo-dev-storage/
├── modules/
│   └── {uuid}.jpg
├── readings/
│   └── {uuid}.png
├── subtopics/
│   └── {uuid}.pdf
├── questions/
│   └── {uuid}.jpg
└── options/
    └── {uuid}.jpg
```

### Features
- **Stream-based uploads** (no local file system usage)
- **Pre-signed URLs** for secure, temporary access
- **File type validation** based on use case
- **Size limits** enforced per endpoint
- **UUID-based naming** for uniqueness

---

## Authentication Flow

### Registration
```
1. POST /auth/register { email, password, name }
2. Generate 6-digit OTP (5-minute expiry)
3. Send OTP via Resend email service
4. User verifies email with OTP
5. Account activated
```

### Login
```
1. POST /auth/login { email, password }
2. Validate credentials
3. Generate access token (1h) and refresh token (7d)
4. Set tokens in httpOnly cookies
5. Return user data
```

### Token Refresh
```
1. POST /auth/refresh (with refresh token cookie)
2. Validate refresh token
3. Generate new access token
4. Update access token cookie
5. Return success
```

### Protected Routes
```typescript
@UseGuards(JwtAuthGuard)
@Get('profile')
async getProfile(@CurrentUser() user: User) {
  return user;
}
```

### Password Reset
```
1. POST /auth/forget-password { email }
2. Generate 6-digit OTP (10-minute expiry)
3. Send OTP via email
4. POST /auth/reset-password { email, otp, newPassword }
5. Validate OTP and update password
```

---

## Development

### Installation
```bash
npm install
```

### Database Setup
```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate deploy

# Seed database (if seed file exists)
npx prisma db seed
```

### Running the Application
```bash
# Development mode with hot-reload
npm run start:dev

# Production build
npm run build

# Production mode
npm run start:prod
```

### Database Management
```bash
# Create new migration
npx prisma migrate dev --name migration_name

# View database in Prisma Studio
npx prisma studio

# Reset database (caution!)
npx prisma migrate reset
```

### Code Quality
```bash
# Run linter
npm run lint

# Format code
npm run format

# Run tests
npm run test

# Run e2e tests
npm run test:e2e
```

---

## AWS Lambda Deployment

### Critical Considerations

#### 1. Fastify Adapter for Lambda
- Use `@vendia/serverless-express` or `aws-serverless-fastify`
- Fastify provides better performance than Express in Lambda

#### 2. Database Connection Pooling
**Prisma Configuration for Serverless:**
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  connection_limit = 1  // Critical for Lambda
}
```

**Recommendations:**
- Use **Prisma Data Proxy** for production
- Or implement **PgBouncer** for connection pooling
- Reuse Prisma Client across Lambda invocations

#### 3. Environment Variables
- Migrate all secrets to **AWS Secrets Manager** or **Parameter Store**
- Use IAM roles for S3 access instead of access keys
- Required secrets:
  - `DATABASE_URL`
  - `JWT_ACCESS_SECRET`
  - `JWT_REFRESH_SECRET`
  - `RESEND_API_KEY`

#### 4. IAM Permissions
Lambda execution role needs:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject"
      ],
      "Resource": "arn:aws:s3:::bluenelumbo-dev-storage/*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "secretsmanager:GetSecretValue"
      ],
      "Resource": "arn:aws:secretsmanager:*:*:secret:*"
    }
  ]
}
```

#### 5. VPC Configuration
- Lambda must be in same VPC as PostgreSQL database
- Configure security groups to allow Lambda → RDS traffic
- Ensure NAT Gateway for external API calls (Resend)

#### 6. API Gateway Configuration
- **Payload size limit**: 10MB (current file upload limit is 100MB)
  - Consider reducing file upload limits or use S3 direct upload
- **Timeout**: Set to 30 seconds (Lambda max)
- **Binary media types**: Enable for file uploads
  ```
  multipart/form-data
  application/pdf
  image/*
  ```

#### 7. Lambda Configuration
```yaml
Runtime: nodejs20.x
Memory: 1024MB (recommended for Prisma)
Timeout: 30s
Environment:
  NODE_ENV: production
  NODE_OPTIONS: --enable-source-maps
Layers:
  - Prisma layer (if using compiled binaries)
```

#### 8. Cold Start Optimization
- **Prisma Client**: Include in Lambda layer or deployment package
- **Connection reuse**: Implement singleton pattern for Prisma
- **Lazy loading**: Load heavy modules only when needed
- **Provisioned concurrency**: Consider for critical endpoints

#### 9. File Upload Strategy
**Current Implementation:**
- ✅ Direct S3 upload (no local file system)
- ✅ Streamed uploads (memory efficient)
- ❌ 100MB file size limit (exceeds API Gateway limit)

**Recommended for Lambda:**
```typescript
// Generate pre-signed URL for direct client → S3 upload
POST /upload/presigned-url
{
  "fileName": "document.pdf",
  "fileType": "application/pdf",
  "useCase": "SUBTOPIC_NOTES"
}

Response:
{
  "uploadUrl": "https://s3.amazonaws.com/...",
  "fileKey": "subtopics/uuid.pdf"
}

// Client uploads directly to S3 using presigned URL
// Then submit form with fileKey instead of file
```

#### 10. Security Hardening
**Update for Production:**
```typescript
// main.ts
app.register(fastifyCookie, {
  secret: process.env.COOKIE_SECRET,
  secure: true,  // Currently false
  httpOnly: true,
  sameSite: 'strict'
});

app.register(cors, {
  origin: process.env.ALLOWED_ORIGINS.split(','),  // Currently '*'
  credentials: true
});
```

#### 11. Monitoring & Logging
- **CloudWatch Logs**: Automatic Lambda logging
- **X-Ray**: Enable for request tracing
- **CloudWatch Metrics**: Monitor cold starts, errors, duration
- **Alarms**: Set up for error rates and latency

#### 12. CI/CD Pipeline
```yaml
# Example: AWS SAM or Serverless Framework
# Build Prisma Client
- npx prisma generate

# Build TypeScript
- npm run build

# Package Lambda
- zip -r function.zip dist/ node_modules/ prisma/

# Deploy to Lambda
- aws lambda update-function-code
```

#### 13. Database Migration Strategy
```bash
# Run migrations before deploying new Lambda version
npx prisma migrate deploy

# Or use Prisma Migrate in CI/CD:
# 1. Deploy Lambda with new code (backwards compatible)
# 2. Run migrations
# 3. Switch traffic to new version
```

#### 14. Known Issues to Address
- [ ] Cookie `secure: false` → Change to `true`
- [ ] CORS `origin: '*'` → Restrict to allowed domains
- [ ] File upload 100MB limit → Reduce or implement direct S3 upload
- [ ] Temporary file directory `./temp-uploads` → Remove (not used currently)
- [ ] S3 credentials in env → Migrate to IAM roles
- [ ] Database connection pooling → Implement for Lambda

#### 15. Deployment Checklist
- [ ] Set up VPC and security groups
- [ ] Configure RDS PostgreSQL with connection pooling
- [ ] Create IAM role with appropriate permissions
- [ ] Store secrets in AWS Secrets Manager
- [ ] Update CORS and cookie settings for production
- [ ] Set up API Gateway with binary media types
- [ ] Configure Lambda memory and timeout
- [ ] Implement direct S3 upload for large files
- [ ] Set up CloudWatch monitoring and alarms
- [ ] Test cold start performance
- [ ] Run load testing
- [ ] Set up CI/CD pipeline
- [ ] Document rollback procedure

---

## API Response Format

All endpoints return standardized responses:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400
}
```

---

## Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

---

## Migration History

Key database migrations:
- `20251031194229_add_auth_fields`: Initial user authentication schema
- `20251109164835_add_los_model`: Content hierarchy structure
- `20251113105513_add_exam_level_ques`: Exam-level questions
- `20251113130105_mockquestions`: Mock exam system

---

## Dependencies

### Production Dependencies
```json
{
  "@nestjs/core": "^11.0.0",
  "@nestjs/platform-fastify": "^11.0.0",
  "@prisma/client": "6.18.0",
  "@aws-sdk/client-s3": "^3.931.0",
  "@aws-sdk/s3-request-presigner": "^3.931.0",
  "@fastify/multipart": "^9.3.0",
  "@fastify/cookie": "^12.0.1",
  "passport": "^0.7.0",
  "bcrypt": "^6.0.0",
  "nestjs-resend": "^1.3.0"
}
```

### Development Dependencies
```json
{
  "typescript": "^5.7.3",
  "prisma": "^6.18.0",
  "@types/node": "^22.5.4",
  "eslint": "^9.9.1",
  "prettier": "^3.3.3"
}
```

---

## Support & Contact

For deployment questions or technical support, contact the development team.

---

## License

[Add your license information here]