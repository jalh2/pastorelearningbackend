const TrackingModel = require('../models/trackingModel')
const StudentModel = require('../models/studentModel')
const MaterialModel = require('../models/materialModel')

const logEngagement = async (req, res) => {
  try {
    const { studentId, materialId, type, duration } = req.body
    if (!studentId || !materialId || !type) {
      return res.status(400).json({ message: 'studentId, materialId, and type are required' })
    }

    const student = await StudentModel.findById(studentId)
    if (!student) return res.status(404).json({ message: 'Student not found' })

    const material = await MaterialModel.findById(materialId)
    if (!material) return res.status(404).json({ message: 'Material not found' })

    const tracking = await TrackingModel.create({
      studentId,
      materialId,
      type,
      duration: duration || null,
      completed: false
    })
    res.status(201).json(tracking)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const getTracking = async (req, res) => {
  try {
    const { id } = req.params
    const tracking = await TrackingModel.findById(id)
    if (!tracking) return res.status(404).json({ message: 'Tracking record not found' })
    res.json(tracking)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listTracking = async (req, res) => {
  try {
    const tracking = await TrackingModel.findAll()
    res.json(tracking)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listStudentTracking = async (req, res) => {
  try {
    const { studentId } = req.params
    const tracking = await TrackingModel.findByStudentId(studentId)
    res.json(tracking)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const listMaterialTracking = async (req, res) => {
  try {
    const { materialId } = req.params
    const tracking = await TrackingModel.findByMaterialId(materialId)
    res.json(tracking)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const getStudentMaterialTracking = async (req, res) => {
  try {
    const { studentId, materialId } = req.params
    const tracking = await TrackingModel.findByStudentAndMaterial(studentId, materialId)
    res.json(tracking)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const updateTracking = async (req, res) => {
  try {
    const { id } = req.params
    const { duration, completed, endedAt } = req.body
    const tracking = await TrackingModel.findById(id)
    if (!tracking) return res.status(404).json({ message: 'Tracking record not found' })

    const updateData = {}
    if (duration !== undefined) updateData.duration = duration
    if (completed !== undefined) updateData.completed = completed
    if (endedAt !== undefined) updateData.endedAt = endedAt

    const updated = await TrackingModel.update(id, updateData)
    res.json(updated)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

const completeTracking = async (req, res) => {
  try {
    const { id } = req.params
    const { duration } = req.body
    const tracking = await TrackingModel.findById(id)
    if (!tracking) return res.status(404).json({ message: 'Tracking record not found' })

    const updated = await TrackingModel.update(id, {
      completed: true,
      endedAt: new Date().toISOString(),
      duration: duration || null
    })
    res.json(updated)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = { logEngagement, getTracking, listTracking, listStudentTracking, listMaterialTracking, getStudentMaterialTracking, updateTracking, completeTracking }
