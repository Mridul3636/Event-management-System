const { pool } = require('../config/db');

exports.getCategories = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY name');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addCategory = async (req, res) => {
  const { name, icon_url } = req.body;
  try {
    const result = await pool.query('INSERT INTO categories (name, icon_url) VALUES ($1, $2) RETURNING *', [name, icon_url]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
