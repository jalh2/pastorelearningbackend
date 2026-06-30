const express = require('express')
const router = express.Router()
const { enrollStudent, getEnrollment, listEnrollments, listStudentEnrollments, listCourseEnrollments, completeEnrollment, removeEnrollment } = require('../controllers/enrollmentController')
const { requireAuth } = require('../middleware/auth')

router.post('/', requireAuth, enrollStudent)
router.get('/', requireAuth, listEnrollments)
router.get('/student/:studentId', listStudentEnrollments)
router.get('/course/:courseId', listCourseEnrollments)
router.get('/:id', getEnrollment)
router.put('/:id/complete', requireAuth, completeEnrollment)
router.delete('/:id', requireAuth, removeEnrollment)

module.exports = router
