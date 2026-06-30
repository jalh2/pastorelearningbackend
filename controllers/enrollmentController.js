const EnrollmentModel = require('../models/enrollmentModel')
const StudentModel = require('../models/studentModel')
const CourseModel = require('../models/courseModel')

const enrollStudent = async (req, res) => {
  try {
    const { studentId, courseId } = req.body
    if (!studentId || !courseId) {
      return res.status(400).json({ message: 'studentId and courseId are required' })
    }

    const student = await StudentModel.findById(studentId)
    if (!student) return res.status(404).json({ message: 'Student not found' })

    const course = await CourseModel.findById(courseId)
    if (!course) return res.status(404).json({ message: 'Course not found' })

    const existing = await EnrollmentModel.findByStudentAndCourse(studentId, courseId)
    if (existing) return res.status(400).json({ message: 'Student already enrolled in this course' })

    const enrollment = await EnrollmentModel.create({
      studentId,
      courseId
    })
    res.status(201).json(enrollment)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const getEnrollment = async (req, res) => {
  try {
    const { id } = req.params
    const enrollment = await EnrollmentModel.findById(id)
    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' })
    res.json(enrollment)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listEnrollments = async (req, res) => {
  try {
    const enrollments = await EnrollmentModel.findAll()
    res.json(enrollments)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listStudentEnrollments = async (req, res) => {
  try {
    const { studentId } = req.params
    const enrollments = await EnrollmentModel.findByStudentId(studentId)
    res.json(enrollments)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listCourseEnrollments = async (req, res) => {
  try {
    const { courseId } = req.params
    const course = await CourseModel.findById(courseId)
    if (!course) return res.status(404).json({ message: 'Course not found' })

    const enrollments = await EnrollmentModel.findByCourseId(courseId)
    res.json(enrollments)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const completeEnrollment = async (req, res) => {
  try {
    const { id } = req.params
    const enrollment = await EnrollmentModel.findById(id)
    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' })

    const updated = await EnrollmentModel.update(id, { completedAt: new Date().toISOString() })
    res.json(updated)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const removeEnrollment = async (req, res) => {
  try {
    const { id } = req.params
    const enrollment = await EnrollmentModel.findById(id)
    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' })

    await EnrollmentModel.remove(id)
    res.json({ success: true })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { enrollStudent, getEnrollment, listEnrollments, listStudentEnrollments, listCourseEnrollments, completeEnrollment, removeEnrollment }
