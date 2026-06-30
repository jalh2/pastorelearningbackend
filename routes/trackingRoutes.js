const express = require('express')
const router = express.Router()
const { logEngagement, getTracking, listTracking, listStudentTracking, listMaterialTracking, getStudentMaterialTracking, updateTracking, completeTracking } = require('../controllers/trackingController')
const { requireAuth } = require('../middleware/auth')

router.post('/', requireAuth, logEngagement)
router.get('/', requireAuth, listTracking)
router.get('/student/:studentId', listStudentTracking)
router.get('/material/:materialId', listMaterialTracking)
router.get('/student/:studentId/material/:materialId', getStudentMaterialTracking)
router.get('/:id', getTracking)
router.put('/:id', requireAuth, updateTracking)
router.put('/:id/complete', requireAuth, completeTracking)

module.exports = router
