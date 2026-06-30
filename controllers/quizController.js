const QuizModel = require('../models/quizModel')
const CourseModel = require('../models/courseModel')

const createQuiz = async (req, res) => {
  try {
    const { courseId, title, questions } = req.body
    if (!courseId || !title || !questions) {
      return res.status(400).json({ message: 'courseId, title, and questions are required' })
    }

    const course = await CourseModel.findById(courseId)
    if (!course) return res.status(404).json({ message: 'Course not found' })

    const quiz = await QuizModel.create({
      courseId,
      title,
      questions
    })
    res.status(201).json(quiz)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const getQuiz = async (req, res) => {
  try {
    const { id } = req.params
    const quiz = await QuizModel.findById(id)
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })
    res.json(quiz)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listQuizzes = async (req, res) => {
  try {
    const quizzes = await QuizModel.findAll()
    res.json(quizzes)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listCourseQuizzes = async (req, res) => {
  try {
    const { courseId } = req.params
    const quizzes = await QuizModel.findByCourseId(courseId)
    res.json(quizzes)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const updateQuiz = async (req, res) => {
  try {
    const { id } = req.params
    const { title, questions } = req.body
    const quiz = await QuizModel.findById(id)
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })

    const updateData = {}
    if (title !== undefined) updateData.title = title
    if (questions !== undefined) updateData.questions = questions

    const updated = await QuizModel.update(id, updateData)
    res.json(updated)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params
    const quiz = await QuizModel.findById(id)
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })

    await QuizModel.remove(id)
    res.json({ success: true })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { createQuiz, getQuiz, listQuizzes, listCourseQuizzes, updateQuiz, deleteQuiz }
