const express = require('express')
const router = express.Router()
const { uploadMaterial, getMaterial, listMaterials, listCourseMaterials, updateMaterial, deleteMaterial } = require('../controllers/materialController')
const { requireAuth } = require('../middleware/auth')

router.post('/', requireAuth, uploadMaterial)
router.get('/', listMaterials)
router.get('/course/:courseId', listCourseMaterials)
router.get('/:id', getMaterial)
router.put('/:id', requireAuth, updateMaterial)
router.delete('/:id', requireAuth, deleteMaterial)

module.exports = router
