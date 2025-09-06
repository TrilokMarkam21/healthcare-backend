// src/controllers/patientController.js
const { query } = require('../config/db');

exports.addPatient = async (req, res) => {
  const { name, age, gender } = req.body;
  const userId = req.user.id;
  try {
    const result = await query(
      'INSERT INTO patients (name, age, gender, user_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, age, gender, userId]
    );
    res.status(201).json({ msg: 'Patient added', patient: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getAllPatients = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await query('SELECT * FROM patients WHERE user_id = $1', [userId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getPatientById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('SELECT * FROM patients WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ msg: 'Patient not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updatePatient = async (req, res) => {
  const { id } = req.params;
  const { name, age, gender } = req.body;
  try {
    const result = await query(
      'UPDATE patients SET name = $1, age = $2, gender = $3 WHERE id = $4 RETURNING *',
      [name, age, gender, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ msg: 'Patient not found' });
    }
    res.json({ msg: 'Patient updated', patient: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deletePatient = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM patients WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ msg: 'Patient not found' });
    }
    res.json({ msg: 'Patient deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};