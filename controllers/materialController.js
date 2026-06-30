const MaterialModel = require('../models/materialModel')
const CourseModel = require('../models/courseModel')

const uploadMaterial = async (req, res) => {
  try {
    const { courseId, title, type, content, duration } = req.body
    if (!courseId || !title || !type || !content) {
      return res.status(400).json({ message: 'courseId, title, type, and content are required' })
    }

    const course = await CourseModel.findById(courseId)
    if (!course) return res.status(404).json({ message: 'Course not found' })

    const material = await MaterialModel.create({
      courseId,
      title,
      type,
      content,
      duration: duration || null
    })
    res.status(201).json(material)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const getMaterial = async (req, res) => {
  try {
    const { id } = req.params
    const material = await MaterialModel.findById(id)
    if (!material) return res.status(404).json({ message: 'Material not found' })
    res.json(material)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listMaterials = async (req, res) => {
  try {
    const materials = await MaterialModel.findAll()
    res.json(materials)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listCourseMaterials = async (req, res) => {
  try {
    const { courseId } = req.params
    const materials = await MaterialModel.findByCourseId(courseId)
    res.json(materials)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const updateMaterial = async (req, res) => {
  try {
    const { id } = req.params
    const { title, type, content, duration } = req.body
    const material = await MaterialModel.findById(id)
    if (!material) return res.status(404).json({ message: 'Material not found' })

    const updateData = {}
    if (title !== undefined) updateData.title = title
    if (type !== undefined) updateData.type = type
    if (content !== undefined) updateData.content = content
    if (duration !== undefined) updateData.duration = duration

    const updated = await MaterialModel.update(id, updateData)
    res.json(updated)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params
    const material = await MaterialModel.findById(id)
    if (!material) return res.status(404).json({ message: 'Material not found' })

    await MaterialModel.remove(id)
    res.json({ success: true })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { uploadMaterial, getMaterial, listMaterials, listCourseMaterials, updateMaterial, deleteMaterial }
