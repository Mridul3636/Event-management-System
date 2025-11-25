const { pool } = require('../config/db');

exports.addService = async (req, res) => {
  const { name, category, price, discount, description, image_url } = req.body;
  const userId = req.user.id;

  try {
    const decorator = await pool.query('SELECT id FROM decorators WHERE user_id = $1', [userId]);
    const result = await pool.query(
      'INSERT INTO services (decorator_id, name, category, price, discount, description, image_url) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [decorator.rows[0].id, name, category, price, discount, description, image_url]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getServices = async (req, res) => {
  const { decorator_id } = req.query;
  try {
    const result = await pool.query('SELECT * FROM services WHERE decorator_id = $1', [decorator_id]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addPortfolio = async (req, res) => {
  const { image_url, title } = req.body;
  const userId = req.user.id;

  try {
    const decorator = await pool.query('SELECT id FROM decorators WHERE user_id = $1', [userId]);
    const result = await pool.query(
      'INSERT INTO portfolio (decorator_id, image_url, title) VALUES ($1, $2, $3) RETURNING *',
      [decorator.rows[0].id, image_url, title]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
