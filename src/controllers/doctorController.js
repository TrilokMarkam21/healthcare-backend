// src/controllers/doctorController.js
const { query } = require('../config/db');

exports.addDoctor = async (req, res) => {
  const { name, specialization } = req.body;
  const userId = req.user.id;
  try {
    const result = await query(
      'INSERT INTO doctors (name, specialization, user_id) VALUES ($1, $2, $3) RETURNING *',
      [name, specialization, userId]
    );
    res.status(201).json({ msg: 'Doctor added', doctor: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getAllDoctors = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await query('SELECT * FROM doctors WHERE user_id = $1', [userId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getDoctorById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('SELECT * FROM doctors WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ msg: 'Doctor not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateDoctor = async (req, res) => {
  const { id } = req.params;
  const { name, specialization } = req.body;
  try {
    const result = await query(
      'UPDATE doctors SET name = $1, specialization = $2 WHERE id = $3 RETURNING *',
      [name, specialization, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ msg: 'Doctor not found' });
    }
    res.json({ msg: 'Doctor updated', doctor: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteDoctor = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM doctors WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ msg: 'Doctor not found' });
    }
    res.json({ msg: 'Doctor deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};