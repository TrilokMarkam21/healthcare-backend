const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const mappingController = require('../controllers/mappingController');

router.post('/', auth, mappingController.assignDoctor);
router.get('/', mappingController.getAllMappings);
router.get('/:patientId', mappingController.getDoctorsByPatient);
router.delete('/:id', auth, mappingController.removeMapping);

module.exports = router;
