# API Quick Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints except `/users/login` and `/students/login` require an active session.

### Login (Teacher/Admin)
```
POST /users/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}

Response: { id, username, role }
```

### Login (Student)
```
POST /students/login
Content-Type: application/json

{
  "username": "student1",
  "password": "student123"
}

Response: { id, username, role, courseId }
```

### Logout
```
POST /users/logout
Response: { success: true }
```

### Get Current User
```
GET /users/me
Response: { id, username, email, firstName, lastName, role, isActive, createdAt, updatedAt }
```

---

## Courses

### Create Course
```
POST /courses
Content-Type: application/json

{
  "title": "Course Title",
  "description": "Course description"
}

Response: { id, title, description, teacherId, createdAt, updatedAt }
```

### List All Courses
```
GET /courses
Response: [{ id, title, description, teacherId, createdAt, updatedAt }, ...]
```

### Get Teacher's Courses
```
GET /courses/my-courses
Response: [{ id, title, description, teacherId, createdAt, updatedAt }, ...]
```

### Get Course Details
```
GET /courses/:id
Response: { id, title, description, teacherId, createdAt, updatedAt }
```

### Update Course
```
PUT /courses/:id
Content-Type: application/json

{
  "title": "New Title",
  "description": "New description"
}

Response: { id, title, description, teacherId, createdAt, updatedAt }
```

### Delete Course
```
DELETE /courses/:id
Response: { success: true }
```

---

## Materials

### Upload Material
```
POST /materials
Content-Type: application/json

{
  "courseId": "course-id",
  "title": "Material Title",
  "type": "video|pdf|text",
  "content": "base64-encoded-content",
  "duration": 1800
}

Response: { id, courseId, title, type, content, duration, createdAt, updatedAt }
```

### List All Materials
```
GET /materials
Response: [{ id, courseId, title, type, content, duration, createdAt, updatedAt }, ...]
```

### Get Course Materials
```
GET /materials/course/:courseId
Response: [{ id, courseId, title, type, content, duration, createdAt, updatedAt }, ...]
```

### Get Material Details
```
GET /materials/:id
Response: { id, courseId, title, type, content, duration, createdAt, updatedAt }
```

### Update Material
```
PUT /materials/:id
Content-Type: application/json

{
  "title": "New Title",
  "type": "video|pdf|text",
  "content": "base64-encoded-content",
  "duration": 1800
}

Response: { id, courseId, title, type, content, duration, createdAt, updatedAt }
```

### Delete Material
```
DELETE /materials/:id
Response: { success: true }
```

---

## Students

### Create Student
```
POST /students
Content-Type: application/json

{
  "username": "student_username",
  "password": "password",
  "email": "student@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "courseId": "course-id"
}

Response: { id, username, email, firstName, lastName, courseId, teacherId, isActive, createdAt, updatedAt }
```

### List All Students
```
GET /students
Response: [{ id, username, email, firstName, lastName, courseId, teacherId, isActive, createdAt, updatedAt }, ...]
```

### Get Teacher's Students
```
GET /students/my-students
Response: [{ id, username, email, firstName, lastName, courseId, teacherId, isActive, createdAt, updatedAt }, ...]
```

### Get Course Students
```
GET /students/course/:courseId
Response: [{ id, username, email, firstName, lastName, courseId, teacherId, isActive, createdAt, updatedAt }, ...]
```

### Get Student Details
```
GET /students/:id
Response: { id, username, email, firstName, lastName, courseId, teacherId, isActive, createdAt, updatedAt }
```

### Update Student
```
PUT /students/:id
Content-Type: application/json

{
  "email": "newemail@example.com",
  "firstName": "Jane",
  "lastName": "Smith",
  "isActive": true
}

Response: { id, username, email, firstName, lastName, courseId, teacherId, isActive, createdAt, updatedAt }
```

### Delete Student
```
DELETE /students/:id
Response: { success: true }
```

---

## Enrollments

### Enroll Student
```
POST /enrollments
Content-Type: application/json

{
  "studentId": "student-id",
  "courseId": "course-id"
}

Response: { id, studentId, courseId, enrolledAt, completedAt }
```

### List All Enrollments
```
GET /enrollments
Response: [{ id, studentId, courseId, enrolledAt, completedAt }, ...]
```

### Get Student Enrollments
```
GET /enrollments/student/:studentId
Response: [{ id, studentId, courseId, enrolledAt, completedAt }, ...]
```

### Get Course Enrollments
```
GET /enrollments/course/:courseId
Response: [{ id, studentId, courseId, enrolledAt, completedAt }, ...]
```

### Get Enrollment Details
```
GET /enrollments/:id
Response: { id, studentId, courseId, enrolledAt, completedAt }
```

### Mark Enrollment Complete
```
PUT /enrollments/:id/complete
Response: { id, studentId, courseId, enrolledAt, completedAt }
```

### Remove Enrollment
```
DELETE /enrollments/:id
Response: { success: true }
```

---

## Quizzes

### Create Quiz
```
POST /quizzes
Content-Type: application/json

{
  "courseId": "course-id",
  "title": "Quiz Title",
  "questions": [
    {
      "id": 1,
      "question": "Question text?",
      "type": "multiple-choice",
      "options": ["Option 1", "Option 2", "Option 3"],
      "correctAnswer": "Option 1"
    }
  ]
}

Response: { id, courseId, title, questions, createdAt, updatedAt }
```

### List All Quizzes
```
GET /quizzes
Response: [{ id, courseId, title, questions, createdAt, updatedAt }, ...]
```

### Get Course Quizzes
```
GET /quizzes/course/:courseId
Response: [{ id, courseId, title, questions, createdAt, updatedAt }, ...]
```

### Get Quiz Details
```
GET /quizzes/:id
Response: { id, courseId, title, questions, createdAt, updatedAt }
```

### Update Quiz
```
PUT /quizzes/:id
Content-Type: application/json

{
  "title": "New Title",
  "questions": [...]
}

Response: { id, courseId, title, questions, createdAt, updatedAt }
```

### Delete Quiz
```
DELETE /quizzes/:id
Response: { success: true }
```

---

## Tracking

### Log Engagement
```
POST /tracking
Content-Type: application/json

{
  "studentId": "student-id",
  "materialId": "material-id",
  "type": "view|read|listen",
  "duration": 1800
}

Response: { id, studentId, materialId, type, duration, startedAt, endedAt, completed }
```

### List All Tracking
```
GET /tracking
Response: [{ id, studentId, materialId, type, duration, startedAt, endedAt, completed }, ...]
```

### Get Student Tracking
```
GET /tracking/student/:studentId
Response: [{ id, studentId, materialId, type, duration, startedAt, endedAt, completed }, ...]
```

### Get Material Tracking
```
GET /tracking/material/:materialId
Response: [{ id, studentId, materialId, type, duration, startedAt, endedAt, completed }, ...]
```

### Get Student-Material Tracking
```
GET /tracking/student/:studentId/material/:materialId
Response: [{ id, studentId, materialId, type, duration, startedAt, endedAt, completed }, ...]
```

### Get Tracking Details
```
GET /tracking/:id
Response: { id, studentId, materialId, type, duration, startedAt, endedAt, completed }
```

### Update Tracking
```
PUT /tracking/:id
Content-Type: application/json

{
  "duration": 2400,
  "completed": false,
  "endedAt": "2026-06-23T22:45:00.000Z"
}

Response: { id, studentId, materialId, type, duration, startedAt, endedAt, completed }
```

### Complete Tracking
```
PUT /tracking/:id/complete
Content-Type: application/json

{
  "duration": 1800
}

Response: { id, studentId, materialId, type, duration, startedAt, endedAt, completed }
```

---

## Error Responses

### 400 Bad Request
```json
{ "message": "Username and password required" }
```

### 401 Unauthorized
```json
{ "message": "Unauthorized" }
```

### 403 Forbidden
```json
{ "message": "Forbidden" }
```

### 404 Not Found
```json
{ "message": "Course not found" }
```

### 500 Server Error
```json
{ "message": "Server error" }
```

---

## Common Workflows

### Teacher Creates Course with Materials
1. POST /courses (create course)
2. POST /materials (upload material 1)
3. POST /materials (upload material 2)
4. POST /quizzes (create quiz)

### Teacher Enrolls Students
1. POST /students (create student 1)
2. POST /students (create student 2)
3. POST /enrollments (enroll student 1)
4. POST /enrollments (enroll student 2)

### Student Views Material
1. POST /students/login (student logs in)
2. GET /courses/:id (view course)
3. GET /materials/course/:courseId (view materials)
4. GET /materials/:id (view specific material)
5. POST /tracking (log view)

### Teacher Tracks Student Progress
1. GET /tracking/student/:studentId (view all tracking)
2. GET /tracking/student/:studentId/material/:materialId (view specific tracking)
3. GET /enrollments/course/:courseId (view enrollments)
