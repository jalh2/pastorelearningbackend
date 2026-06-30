const StudentModel = require('../models/studentModel')
const CourseModel = require('../models/courseModel')
const { hashPassword, comparePassword } = require('../utils/encryption')

const createStudent = async (req, res) => {
  try {
    const { username, password, email, firstName, lastName, courseId } = req.body
    if (!username || !password || !courseId) {
      return res.status(400).json({ message: 'Username, password, and courseId are required' })
    }

    const course = await CourseModel.findById(courseId)
    if (!course) return res.status(404).json({ message: 'Course not found' })

    const existing = await StudentModel.findOne('username', username)
    if (existing) return res.status(400).json({ message: 'Username already exists' })

    const hashed = hashPassword(password)
    const student = await StudentModel.create({
      username,
      password: hashed,
      email: email || '',
      firstName: firstName || '',
      lastName: lastName || '',
      courseId,
      teacherId: req.session.user?.id || course.teacherId || '',
      isActive: true
    })
    const { password: _, ...safeStudent } = student
    res.status(201).json(safeStudent)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const getStudent = async (req, res) => {
  try {
    const { id } = req.params
    const student = await StudentModel.findById(id)
    if (!student) return res.status(404).json({ message: 'Student not found' })
    const { password, ...safeStudent } = student
    res.json(safeStudent)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listStudents = async (req, res) => {
  try {
    const students = await StudentModel.findAll()
    const safeStudents = students.map(({ password, ...rest }) => rest)
    res.json(safeStudents)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listCourseStudents = async (req, res) => {
  try {
    const { courseId } = req.params
    const course = await CourseModel.findById(courseId)
    if (!course) return res.status(404).json({ message: 'Course not found' })

    const students = await StudentModel.findByCourseId(courseId)
    const safeStudents = students.map(({ password, ...rest }) => rest)
    res.json(safeStudents)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listTeacherStudents = async (req, res) => {
  try {
    const teacherId = req.session.user?.id
    if (!teacherId) return res.json([])
    const students = await StudentModel.findByTeacherId(teacherId)
    const safeStudents = students.map(({ password, ...rest }) => rest)
    res.json(safeStudents)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params
    const { email, firstName, lastName, isActive } = req.body
    const student = await StudentModel.findById(id)
    if (!student) return res.status(404).json({ message: 'Student not found' })

    const updateData = {}
    if (email !== undefined) updateData.email = email
    if (firstName !== undefined) updateData.firstName = firstName
    if (lastName !== undefined) updateData.lastName = lastName
    if (isActive !== undefined) updateData.isActive = isActive

    const updated = await StudentModel.update(id, updateData)
    const { password: _, ...safeStudent } = updated
    res.json(safeStudent)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params
    const student = await StudentModel.findById(id)
    if (!student) return res.status(404).json({ message: 'Student not found' })

    await StudentModel.remove(id)
    res.json({ success: true })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const studentLogin = async (req, res) => {
  try {
    const { username, password } = req.body
    if (!username || !password) return res.status(400).json({ message: 'Username and password required' })

    const student = await StudentModel.findOne('username', username)
    if (!student || !student.isActive) return res.status(401).json({ message: 'Invalid credentials' })

    const valid = comparePassword(password, student.password)
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' })

    req.session.user = { id: student.id, username: student.username, role: 'student', courseId: student.courseId }
    res.json({ id: student.id, username: student.username, role: 'student', courseId: student.courseId })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { createStudent, getStudent, listStudents, listCourseStudents, listTeacherStudents, updateStudent, deleteStudent, studentLogin }
