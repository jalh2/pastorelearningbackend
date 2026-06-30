require('dotenv').config()
const { db } = require('../config')
const { hashPassword } = require('../utils/encryption')

const seedAdmin = async () => {
  try {
    const usersCollection = db.collection('users')

    const existing = await usersCollection.where('username', '==', 'admin').limit(1).get()
    if (!existing.empty) {
      console.log('Admin user already exists')
      return
    }

    const now = new Date().toISOString()
    const adminData = {
      username: 'admin',
      password: hashPassword('admin123'),
      email: 'admin@pastoral.com',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      isActive: true,
      createdAt: now,
      updatedAt: now
    }

    const ref = await usersCollection.add(adminData)
    console.log(`Admin user created with ID: ${ref.id}`)
    console.log('Admin credentials: username=admin, password=admin123')
  } catch (e) {
    console.error('Error seeding admin:', e)
  } finally {
    process.exit(0)
  }
}

seedAdmin()
