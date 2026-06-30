# Pastoral Learning Dashboard - Backend Architecture Plan

## Project Overview
E-learning platform for pastors where teachers/admins can:
- Create courses and upload learning materials (videos, PDFs, text)
- Create student accounts for their courses
- Create tests and quizzes
- Track student engagement (video duration, text file open duration, etc.)

## Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Firestore (Firebase Admin SDK)
- **Authentication**: express-session with crypto/pbkdf2 password hashing
- **Media Storage**: Base64 encoded in Firestore documents
- **Architecture Pattern**: MVC (Models, Controllers, Routes)

## Backend Folder Structure (Replicated from firebasecmstest)
```
backend/
├── config.js                 # Firebase Admin initialization
├── server.js                 # Express app setup & route mounting
├── package.json              # Dependencies
├── .env                       # Environment variables
├── controllers/              # Business logic handlers
│   ├── userController.js     # Teacher/admin user management
│   ├── courseController.js   # Course CRUD operations
│   ├── materialController.js # Learning material uploads & retrieval
│   ├── studentController.js  # Student account management
│   ├── enrollmentController.js # Course enrollment
│   ├── quizController.js     # Quiz/test creation & management
│   └── trackingController.js # Student engagement tracking
├── models/                   # Firestore data access layer
│   ├── userModel.js          # User queries (teachers/admins/students)
│   ├── courseModel.js        # Course queries
│   ├── materialModel.js      # Material queries
│   ├── studentModel.js       # Student queries
│   ├── enrollmentModel.js    # Enrollment queries
│   ├── quizModel.js          # Quiz queries
│   └── trackingModel.js      # Engagement tracking queries
├── routes/                   # API endpoint definitions
│   ├── userRoutes.js         # /api/users endpoints
│   ├── courseRoutes.js       # /api/courses endpoints
│   ├── materialRoutes.js     # /api/materials endpoints
│   ├── studentRoutes.js      # /api/students endpoints
│   ├── enrollmentRoutes.js   # /api/enrollments endpoints
│   ├── quizRoutes.js         # /api/quizzes endpoints
│   └── trackingRoutes.js     # /api/tracking endpoints
├── middleware/               # Custom middleware
│   ├── auth.js               # Authentication & role-based access control
│   └── errorMiddleware.js    # Error handling
├── utils/                    # Utility functions
│   └── encryption.js         # Password hashing & verification
└── seeds/                    # Data seeding scripts
    ├── seedAdmin.js          # Create initial admin user
    └── seedContent.js        # Create initial courses & materials
```

## Firestore Collections Schema

### users
- **id** (auto-generated)
- **username** (string, unique)
- **password** (string, hashed)
- **role** (string: 'teacher', 'admin', 'student')
- **email** (string)
- **firstName** (string)
- **lastName** (string)
- **isActive** (boolean)
- **createdAt** (ISO timestamp)
- **updatedAt** (ISO timestamp)

### courses
- **id** (auto-generated)
- **title** (string)
- **description** (string)
- **teacherId** (string, reference to users)
- **createdAt** (ISO timestamp)
- **updatedAt** (ISO timestamp)

### materials
- **id** (auto-generated)
- **courseId** (string, reference to courses)
- **title** (string)
- **type** (string: 'video', 'pdf', 'text')
- **content** (string, Base64 encoded for media)
- **duration** (number, seconds for video/audio)
- **createdAt** (ISO timestamp)
- **updatedAt** (ISO timestamp)

### students
- **id** (auto-generated)
- **username** (string, unique)
- **password** (string, hashed)
- **email** (string)
- **firstName** (string)
- **lastName** (string)
- **courseId** (string, reference to courses)
- **teacherId** (string, reference to users)
- **isActive** (boolean)
- **createdAt** (ISO timestamp)
- **updatedAt** (ISO timestamp)

### enrollments
- **id** (auto-generated)
- **studentId** (string, reference to students)
- **courseId** (string, reference to courses)
- **enrolledAt** (ISO timestamp)
- **completedAt** (ISO timestamp, nullable)

### quizzes
- **id** (auto-generated)
- **courseId** (string, reference to courses)
- **title** (string)
- **questions** (array of question objects)
- **createdAt** (ISO timestamp)
- **updatedAt** (ISO timestamp)

### tracking
- **id** (auto-generated)
- **studentId** (string, reference to students)
- **materialId** (string, reference to materials)
- **type** (string: 'view', 'read', 'listen')
- **duration** (number, seconds)
- **startedAt** (ISO timestamp)
- **endedAt** (ISO timestamp)
- **completed** (boolean)

## Implementation Phases

### Phase 1: Core Infrastructure ✓ (In Progress)
- [x] Review firebasecmstest backend structure
- [ ] Set up config.js with Firebase Admin initialization
- [ ] Set up server.js with Express, CORS, session, middleware
- [ ] Create middleware (auth.js, errorMiddleware.js)
- [ ] Create utils/encryption.js for password hashing

### Phase 2: User Management
- [ ] Create userModel.js with CRUD operations
- [ ] Create userController.js with login/logout/getMe/createUser/listUsers/updateUser/deleteUser
- [ ] Create userRoutes.js with public & authenticated endpoints
- [ ] Create seed script for initial admin user

### Phase 3: Course Management
- [ ] Create courseModel.js
- [ ] Create courseController.js (CRUD for courses)
- [ ] Create courseRoutes.js
- [ ] Implement teacher-specific course endpoints

### Phase 4: Learning Materials
- [ ] Create materialModel.js
- [ ] Create materialController.js (upload, retrieve, delete materials)
- [ ] Create materialRoutes.js
- [ ] Implement Base64 encoding for media files

### Phase 5: Student Management
- [ ] Create studentModel.js
- [ ] Create studentController.js (create student accounts, list students)
- [ ] Create studentRoutes.js
- [ ] Implement teacher-specific student creation

### Phase 6: Enrollment & Access Control
- [ ] Create enrollmentModel.js
- [ ] Create enrollmentController.js
- [ ] Create enrollmentRoutes.js
- [ ] Implement course access validation

### Phase 7: Quizzes & Tests
- [ ] Create quizModel.js
- [ ] Create quizController.js (CRUD for quizzes)
- [ ] Create quizRoutes.js
- [ ] Implement quiz submission & grading

### Phase 8: Engagement Tracking
- [ ] Create trackingModel.js
- [ ] Create trackingController.js (log views, reads, listens)
- [ ] Create trackingRoutes.js
- [ ] Implement duration tracking for videos/audio

### Phase 9: Seeding & Testing
- [ ] Create seedContent.js for initial courses & materials
- [ ] Test all endpoints with seed data
- [ ] Document API endpoints

## Key Implementation Notes
1. **Base64 Media**: All images, videos, PDFs stored as Base64 in Firestore
2. **Password Security**: Use crypto/pbkdf2 for hashing (see firebasecmstest pattern)
3. **Session Management**: Use express-session with 7-day cookie expiry
4. **Role-Based Access**: Implement requireAuth and requireRole middleware
5. **Error Handling**: Centralized error middleware for consistent responses
6. **Timestamps**: All documents use ISO timestamp format (createdAt, updatedAt)

## API Endpoint Structure
```
POST   /api/users/login              # Public login
POST   /api/users/logout             # Authenticated logout
GET    /api/users/me                 # Get current user
POST   /api/users                    # Create user (admin only)
GET    /api/users                    # List users (admin only)
PUT    /api/users/:id                # Update user (admin only)
DELETE /api/users/:id                # Delete user (admin only)

POST   /api/courses                  # Create course (teacher)
GET    /api/courses                  # List courses (teacher's courses)
GET    /api/courses/:id              # Get course details
PUT    /api/courses/:id              # Update course (teacher)
DELETE /api/courses/:id              # Delete course (teacher)

POST   /api/materials                # Upload material (teacher)
GET    /api/materials/:id            # Get material
DELETE /api/materials/:id            # Delete material (teacher)

POST   /api/students                 # Create student (teacher)
GET    /api/students                 # List students (teacher's students)
PUT    /api/students/:id             # Update student (teacher)
DELETE /api/students/:id             # Delete student (teacher)

POST   /api/enrollments              # Enroll student
GET    /api/enrollments              # List enrollments
DELETE /api/enrollments/:id          # Remove enrollment

POST   /api/quizzes                  # Create quiz (teacher)
GET    /api/quizzes/:id              # Get quiz
PUT    /api/quizzes/:id              # Update quiz (teacher)
DELETE /api/quizzes/:id              # Delete quiz (teacher)
POST   /api/quizzes/:id/submit       # Submit quiz answers

POST   /api/tracking                 # Log engagement
GET    /api/tracking                 # Get tracking data (teacher/admin)
```

## Next Steps
1. Set up config.js and server.js
2. Create middleware files
3. Create utils/encryption.js
4. Begin Phase 2: User Management implementation
