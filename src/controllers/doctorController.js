const { Doctor } = require('../models');

const createDoctor = async (req, res) => {
  try {
    const { name, specialization } = req.body;
    const doctor = await Doctor.create({ name, specialization });
    res.status(201).json(doctor);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll();
    res.json(doctors);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    await doctor.update(req.body);
    res.json(doctor);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    await doctor.destroy();
    res.json({ message: 'Doctor deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

module.exports = { createDoctor, getAllDoctors, getDoctor, updateDoctor, deleteDoctor };
