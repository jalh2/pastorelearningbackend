const express = require('express')
const router = express.Router()
const { createCourse, getCourse, listCourses, listTeacherCourses, updateCourse, deleteCourse } = require('../controllers/courseController')
const { requireAuth } = require('../middleware/auth')

router.post('/', requireAuth, createCourse)
router.get('/', listCourses)
router.get('/my-courses', requireAuth, listTeacherCourses)
router.get('/:id', getCourse)
router.put('/:id', requireAuth, updateCourse)
router.delete('/:id', requireAuth, deleteCourse)

module.exports = router
