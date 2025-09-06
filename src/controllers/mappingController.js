const { Mapping, Patient, Doctor } = require('../models');

const assignDoctor = async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;
    const mapping = await Mapping.create({ patientId, doctorId });
    res.status(201).json(mapping);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getAllMappings = async (req, res) => {
  try {
    const mappings = await Mapping.findAll({ include: [Patient, Doctor] });
    res.json(mappings);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getDoctorsByPatient = async (req, res) => {
  try {
    const mappings = await Mapping.findAll({ where: { patientId: req.params.patientId }, include: [Doctor] });
    res.json(mappings.map(m => m.Doctor));
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const removeMapping = async (req, res) => {
  try {
    const mapping = await Mapping.findByPk(req.params.id);
    if (!mapping) return res.status(404).json({ message: 'Mapping not found' });
    await mapping.destroy();
    res.json({ message: 'Mapping removed' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

module.exports = { assignDoctor, getAllMappings, getDoctorsByPatient, removeMapping };
