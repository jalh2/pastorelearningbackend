const { db } = require('../config')

const collection = db.collection('tracking')

const defaults = {
  studentId: '',
  materialId: '',
  type: '',
  duration: null,
  startedAt: null,
  endedAt: null,
  completed: false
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
  const docData = { ...defaults, ...data, startedAt: now }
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
  const snapshot = await collection.orderBy('startedAt', 'desc').get()
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

const findByStudentId = async (studentId) => {
  const snapshot = await collection.where('studentId', '==', studentId).get()
  const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  return items.sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''))
}

const findByMaterialId = async (materialId) => {
  const snapshot = await collection.where('materialId', '==', materialId).get()
  const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  return items.sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''))
}

const findByStudentAndMaterial = async (studentId, materialId) => {
  const snapshot = await collection.where('studentId', '==', studentId).where('materialId', '==', materialId).get()
  const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  return items.sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''))
}

module.exports = { collection, defaults, findOne, findById, create, update, remove, findAll, findByStudentId, findByMaterialId, findByStudentAndMaterial }
