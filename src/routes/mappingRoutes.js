// src/routes/mappingRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const mappingController = require('../controllers/mappingController');

router.post('/', auth, mappingController.mapDoctorToPatient);
router.get('/', mappingController.getAllMappings);
router.get('/:patient_id', mappingController.getDoctorsForPatient);
router.delete('/:id', auth, mappingController.deleteMapping);

module.exports = router;