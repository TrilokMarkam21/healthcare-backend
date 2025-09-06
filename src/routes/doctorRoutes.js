const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const doctorController = require('../controllers/doctorController');

router.post('/', auth, doctorController.createDoctor);
router.get('/', doctorController.getAllDoctors);
router.get('/:id', doctorController.getDoctor);
router.put('/:id', auth, doctorController.updateDoctor);
router.delete('/:id', auth, doctorController.deleteDoctor);

module.exports = router;
