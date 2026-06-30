# Pastoral Learning Dashboard - Backend API

A Node.js/Express backend for an e-learning platform designed for pastors and students. Teachers can create courses, upload learning materials (videos, PDFs, text), manage student accounts, and track student engagement.

## Features

- **User Management**: Admin and teacher account management with secure password hashing
- **Course Management**: Create and manage courses
- **Learning Materials**: Upload and manage videos, PDFs, and text content (stored as Base64 in Firestore)
- **Student Management**: Create student accounts and manage enrollments
- **Quizzes & Tests**: Create and manage quizzes with multiple-choice questions
- **Engagement Tracking**: Track student interactions with materials (view duration, read time, etc.)
- **Session-Based Authentication**: Secure session management with express-session

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.x
- **Database**: Firestore (Firebase Admin SDK)
- **Authentication**: express-session with crypto/pbkdf2 password hashing
- **CORS**: Enabled for cross-origin requests

## Project Structure

```
backend/
├── config.js                    # Firebase Admin initialization
├── server.js                    # Express app setup
├── package.json                 # Dependencies
├── .env                         # Environment variables
├── controllers/                 # Business logic
│   ├── userController.js
│   ├── courseController.js
│   ├── materialController.js
│   ├── studentController.js
│   ├── enrollmentController.js
│   ├── quizController.js
│   └── trackingController.js
├── models/                      # Firestore data access layer
│   ├── userModel.js
│   ├── courseModel.js
│   ├── materialModel.js
│   ├── studentModel.js
│   ├── enrollmentModel.js
│   ├── quizModel.js
│   └── trackingModel.js
├── routes/                      # API endpoint definitions
│   ├── userRoutes.js
│   ├── courseRoutes.js
│   ├── materialRoutes.js
│   ├── studentRoutes.js
│   ├── enrollmentRoutes.js
│   ├── quizRoutes.js
│   └── trackingRoutes.js
├── middleware/                  # Custom middleware
│   ├── auth.js                  # Authentication & authorization
│   └── errorMiddleware.js       # Error handling
├── utils/                       # Utility functions
│   └── encryption.js            # Password hashing
└── seeds/                       # Database seeding scripts
    ├── seedAdmin.js             # Create initial admin user
    └── seedContent.js           # Create sample courses & materials
```

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up Firebase**:
   - Create a Firebase project and download the service account JSON file
   - Place it in the backend directory as `firebase-adminsdk.json`
   - Update the `.env` file with the correct path if needed

3. **Configure environment variables** (`.env`):
   ```
   NODE_ENV=development
   PORT=5000
   SESSION_SECRET=your_session_secret_key_here_change_in_production
   GOOGLE_APPLICATION_CREDENTIALS=./firebase-adminsdk.json
   ```

## Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## Seeding Database

Create initial data for testing:

**Seed admin user only**:
```bash
npm run seed
```
- Creates admin user with credentials: `admin` / `admin123`

**Seed courses, materials, and students**:
```bash
npm run seed:content
```
- Creates a sample teacher account
- Creates a sample course with materials
- Creates sample student accounts
- Creates a sample quiz

**Seed everything**:
```bash
npm run seed:all
```

## API Endpoints

### Authentication
- `POST /api/users/login` - Login (admin/teacher)
- `POST /api/students/login` - Login (student)
- `POST /api/users/logout` - Logout
- `GET /api/users/me` - Get current user

### Users (Admin only)
- `POST /api/users` - Create user
- `GET /api/users` - List all users
- `GET /api/users/teachers` - List teachers
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Courses
- `POST /api/courses` - Create course (teacher)
- `GET /api/courses` - List all courses
- `GET /api/courses/my-courses` - List teacher's courses
- `GET /api/courses/:id` - Get course details
- `PUT /api/courses/:id` - Update course (teacher)
- `DELETE /api/courses/:id` - Delete course (teacher)

### Materials
- `POST /api/materials` - Upload material (teacher)
- `GET /api/materials` - List all materials
- `GET /api/materials/course/:courseId` - List course materials
- `GET /api/materials/:id` - Get material
- `PUT /api/materials/:id` - Update material (teacher)
- `DELETE /api/materials/:id` - Delete material (teacher)

### Students
- `POST /api/students/login` - Student login
- `POST /api/students` - Create student (teacher)
- `GET /api/students` - List all students
- `GET /api/students/my-students` - List teacher's students
- `GET /api/students/course/:courseId` - List course students
- `GET /api/students/:id` - Get student details
- `PUT /api/students/:id` - Update student (teacher)
- `DELETE /api/students/:id` - Delete student (teacher)

### Enrollments
- `POST /api/enrollments` - Enroll student (teacher)
- `GET /api/enrollments` - List all enrollments
- `GET /api/enrollments/student/:studentId` - List student enrollments
- `GET /api/enrollments/course/:courseId` - List course enrollments
- `GET /api/enrollments/:id` - Get enrollment details
- `PUT /api/enrollments/:id/complete` - Mark enrollment complete
- `DELETE /api/enrollments/:id` - Remove enrollment (teacher)

### Quizzes
- `POST /api/quizzes` - Create quiz (teacher)
- `GET /api/quizzes` - List all quizzes
- `GET /api/quizzes/course/:courseId` - List course quizzes
- `GET /api/quizzes/:id` - Get quiz details
- `PUT /api/quizzes/:id` - Update quiz (teacher)
- `DELETE /api/quizzes/:id` - Delete quiz (teacher)

### Tracking
- `POST /api/tracking` - Log engagement
- `GET /api/tracking` - List all tracking records
- `GET /api/tracking/student/:studentId` - List student tracking
- `GET /api/tracking/material/:materialId` - List material tracking
- `GET /api/tracking/student/:studentId/material/:materialId` - Get specific tracking
- `GET /api/tracking/:id` - Get tracking record
- `PUT /api/tracking/:id` - Update tracking record
- `PUT /api/tracking/:id/complete` - Mark tracking complete

## Firestore Collections

### users
```javascript
{
  id: string,
  username: string (unique),
  password: string (hashed),
  email: string,
  firstName: string,
  lastName: string,
  role: 'admin' | 'teacher' | 'student',
  isActive: boolean,
  createdAt: ISO timestamp,
  updatedAt: ISO timestamp
}
```

### courses
```javascript
{
  id: string,
  title: string,
  description: string,
  teacherId: string (reference to users),
  createdAt: ISO timestamp,
  updatedAt: ISO timestamp
}
```

### materials
```javascript
{
  id: string,
  courseId: string (reference to courses),
  title: string,
  type: 'video' | 'pdf' | 'text',
  content: string (Base64 encoded),
  duration: number (seconds, for video/audio),
  createdAt: ISO timestamp,
  updatedAt: ISO timestamp
}
```

### students
```javascript
{
  id: string,
  username: string (unique),
  password: string (hashed),
  email: string,
  firstName: string,
  lastName: string,
  courseId: string (reference to courses),
  teacherId: string (reference to users),
  isActive: boolean,
  createdAt: ISO timestamp,
  updatedAt: ISO timestamp
}
```

### enrollments
```javascript
{
  id: string,
  studentId: string (reference to students),
  courseId: string (reference to courses),
  enrolledAt: ISO timestamp,
  completedAt: ISO timestamp (nullable)
}
```

### quizzes
```javascript
{
  id: string,
  courseId: string (reference to courses),
  title: string,
  questions: array of question objects,
  createdAt: ISO timestamp,
  updatedAt: ISO timestamp
}
```

### tracking
```javascript
{
  id: string,
  studentId: string (reference to students),
  materialId: string (reference to materials),
  type: 'view' | 'read' | 'listen',
  duration: number (seconds),
  startedAt: ISO timestamp,
  endedAt: ISO timestamp (nullable),
  completed: boolean
}
```

## Authentication & Authorization

- **Session-based**: Uses express-session with 7-day cookie expiry
- **Password hashing**: PBKDF2 with SHA-512 (1000 iterations)
- **Role-based access control**: Admin, Teacher, Student roles
- **Middleware**: `requireAuth` and `requireRole` middleware for protected routes

## Error Handling

All errors return JSON responses with appropriate HTTP status codes:
- `400` - Bad Request (missing/invalid data)
- `401` - Unauthorized (not authenticated)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Server Error

## Notes

- All media files (videos, PDFs) are stored as Base64 strings in Firestore
- Keep Firestore document size limits in mind when uploading large files
- Session cookies are HTTP-only and secure in production
- CORS is enabled for all origins in development (configure for production)

## Development

To add new features:
1. Create a model in `models/` for database operations
2. Create a controller in `controllers/` for business logic
3. Create routes in `routes/` and mount in `server.js`
4. Use middleware for authentication/authorization as needed

## License

ISC
