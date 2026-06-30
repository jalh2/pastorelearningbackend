const { db } = require('../config')

const collection = db.collection('enrollments')

const defaults = {
  studentId: '',
  courseId: '',
  enrolledAt: null,
  completedAt: null
}

const findOne = async (field, value) => {
  const snapshot = await collection.where(field, '==', value).limit(1).get()
  if (snapshot.empty) return null
  const doc = snapshot.docs[0]
  return { id: doc.id, ...doc.data() }
}

const findById = async (id) => {
  const doc = await collection.doc(id).get()
  if (!doc.exists) return null
  return { id: doc.id, ...doc.data() }
}

const create = async (data) => {
  const now = new Date().toISOString()
  const docData = { ...defaults, ...data, enrolledAt: now }
  const ref = await collection.add(docData)
  return { id: ref.id, ...docData }
}

const update = async (id, data) => {
  await collection.doc(id).update(data)
  return findById(id)
}

const remove = async (id) => {
  await collection.doc(id).delete()
  return { success: true }
}

const findAll = async () => {
  const snapshot = await collection.orderBy('enrolledAt', 'desc').get()
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

const findByStudentId = async (studentId) => {
  const snapshot = await collection.where('studentId', '==', studentId).get()
  const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  return items.sort((a, b) => (b.enrolledAt || '').localeCompare(a.enrolledAt || ''))
}

const findByCourseId = async (courseId) => {
  const snapshot = await collection.where('courseId', '==', courseId).get()
  const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  return items.sort((a, b) => (b.enrolledAt || '').localeCompare(a.enrolledAt || ''))
}

const findByStudentAndCourse = async (studentId, courseId) => {
  const snapshot = await collection.where('studentId', '==', studentId).where('courseId', '==', courseId).limit(1).get()
  if (snapshot.empty) return null
  const doc = snapshot.docs[0]
  return { id: doc.id, ...doc.data() }
}

module.exports = { collection, defaults, findOne, findById, create, update, remove, findAll, findByStudentId, findByCourseId, findByStudentAndCourse }
