const CourseModel = require('../models/courseModel')

const createCourse = async (req, res) => {
  try {
    const { title, description } = req.body
    if (!title) return res.status(400).json({ message: 'Title is required' })

    const course = await CourseModel.create({
      title,
      description: description || '',
      teacherId: req.session.user?.id || ''
    })
    res.status(201).json(course)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const getCourse = async (req, res) => {
  try {
    const { id } = req.params
    const course = await CourseModel.findById(id)
    if (!course) return res.status(404).json({ message: 'Course not found' })
    res.json(course)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listCourses = async (req, res) => {
  try {
    const courses = await CourseModel.findAll()
    res.json(courses)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listTeacherCourses = async (req, res) => {
  try {
    const teacherId = req.session.user?.id
    if (!teacherId) return res.json([])
    const courses = await CourseModel.findByTeacherId(teacherId)
    res.json(courses)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const updateCourse = async (req, res) => {
  try {
    const { id } = req.params
    const { title, description } = req.body
    const course = await CourseModel.findById(id)
    if (!course) return res.status(404).json({ message: 'Course not found' })

    const updateData = {}
    if (title !== undefined) updateData.title = title
    if (description !== undefined) updateData.description = description

    const updated = await CourseModel.update(id, updateData)
    res.json(updated)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params
    const course = await CourseModel.findById(id)
    if (!course) return res.status(404).json({ message: 'Course not found' })

    await CourseModel.remove(id)
    res.json({ success: true })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { createCourse, getCourse, listCourses, listTeacherCourses, updateCourse, deleteCourse }
