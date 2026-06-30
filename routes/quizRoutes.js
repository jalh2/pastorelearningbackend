const express = require('express')
const router = express.Router()
const { createQuiz, getQuiz, listQuizzes, listCourseQuizzes, updateQuiz, deleteQuiz } = require('../controllers/quizController')
const { requireAuth } = require('../middleware/auth')

router.post('/', requireAuth, createQuiz)
router.get('/', listQuizzes)
router.get('/course/:courseId', listCourseQuizzes)
router.get('/:id', getQuiz)
router.put('/:id', requireAuth, updateQuiz)
router.delete('/:id', requireAuth, deleteQuiz)

module.exports = router
