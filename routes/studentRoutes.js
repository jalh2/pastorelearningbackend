const express = require('express')
const router = express.Router()
const { createStudent, getStudent, listStudents, listCourseStudents, listTeacherStudents, updateStudent, deleteStudent, studentLogin } = require('../controllers/studentController')
const { requireAuth } = require('../middleware/auth')

router.post('/login', studentLogin)

router.post('/', requireAuth, createStudent)
router.get('/', requireAuth, listStudents)
router.get('/my-students', requireAuth, listTeacherStudents)
router.get('/course/:courseId', listCourseStudents)
router.get('/:id', getStudent)
router.put('/:id', requireAuth, updateStudent)
router.delete('/:id', requireAuth, deleteStudent)

module.exports = router
