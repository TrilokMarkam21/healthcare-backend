const { Patient } = require('../models');

const createPatient = async (req, res) => {
  try {
    const { name, age, gender } = req.body;
    const patient = await Patient.create({ name, age, gender, userId: req.user.id });
    res.status(201).json(patient);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({ where: { userId: req.user.id } });
    res.json(patients);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getPatient = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    await patient.update(req.body);
    res.json(patient);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    await patient.destroy();
    res.json({ message: 'Patient deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

module.exports = { createPatient, getAllPatients, getPatient, updatePatient, deletePatient };
