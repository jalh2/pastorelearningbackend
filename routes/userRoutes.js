const express = require('express')
const router = express.Router()
const { login, logout, getMe, createUser, listUsers, listTeachers, updateUser, deleteUser } = require('../controllers/userController')
const { requireAuth, requireRole } = require('../middleware/auth')

router.post('/login', login)

router.post('/logout', requireAuth, logout)
router.get('/me', requireAuth, getMe)

router.post('/', requireAuth, requireRole(['admin']), createUser)
router.get('/', requireAuth, requireRole(['admin']), listUsers)
router.get('/teachers', requireAuth, listTeachers)
router.put('/:id', requireAuth, requireRole(['admin']), updateUser)
router.delete('/:id', requireAuth, requireRole(['admin']), deleteUser)

module.exports = router
