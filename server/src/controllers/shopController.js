const { pool } = require('../config/db');

exports.getShopItems = async (req, res) => {
  const { category } = req.query;
  let query = 'SELECT * FROM shop_items WHERE stock > 0';
  const params = [];

  if (category) {
    params.push(category);
    query += ` AND category = $${params.length}`;
  }

  try {
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createShopOrder = async (req, res) => {
  const { items, total_amount, delivery_address } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      'INSERT INTO shop_orders (user_id, items, total_amount, delivery_address) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, JSON.stringify(items), total_amount, delivery_address]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getShopOrders = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await pool.query('SELECT * FROM shop_orders WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
