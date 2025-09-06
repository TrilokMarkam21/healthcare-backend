// src/controllers/mappingController.js
const { query } = require('../config/db');

exports.mapDoctorToPatient = async (req, res) => {
  const { patient_id, doctor_id } = req.body;
  try {
    const result = await query(
      'INSERT INTO patient_doctor_mapping (patient_id, doctor_id) VALUES ($1, $2) RETURNING *',
      [patient_id, doctor_id]
    );
    res.status(201).json({ msg: 'Mapping created', mapping: result.rows[0] });
  } catch (err) {
    if (err.code === '23505') { // PostgreSQL unique violation error code
      return res.status(409).json({ msg: 'Patient is already assigned to this doctor' });
    }
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getAllMappings = async (req, res) => {
  try {
    const result = await query(
      'SELECT p.name AS patient_name, d.name AS doctor_name FROM patient_doctor_mapping pd JOIN patients p ON pd.patient_id = p.id JOIN doctors d ON pd.doctor_id = d.id'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getDoctorsForPatient = async (req, res) => {
  const { patient_id } = req.params;
  try {
    const result = await query(
      'SELECT d.name, d.specialization FROM patient_doctor_mapping pd JOIN doctors d ON pd.doctor_id = d.id WHERE pd.patient_id = $1',
      [patient_id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ msg: 'No doctors found for this patient' });
    }
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteMapping = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM patient_doctor_mapping WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ msg: 'Mapping not found' });
    }
    res.json({ msg: 'Mapping deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};