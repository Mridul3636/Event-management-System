const { pool } = require('../config/db');

exports.createOrder = async (req, res) => {
  const { decorator_id, service_id, event_date, event_location, total_amount } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      'INSERT INTO orders (user_id, decorator_id, service_id, event_date, event_location, total_amount) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [userId, decorator_id, service_id, event_date, event_location, total_amount]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserOrders = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await pool.query(
      `SELECT o.*, d.company_name, d.logo_url, s.name as service_name 
       FROM orders o 
       JOIN decorators d ON o.decorator_id = d.id 
       JOIN services s ON o.service_id = s.id 
       WHERE o.user_id = $1 ORDER BY o.created_at DESC`,
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDecoratorOrders = async (req, res) => {
  const userId = req.user.id;
  try {
    const decorator = await pool.query('SELECT id FROM decorators WHERE user_id = $1', [userId]);
    const result = await pool.query(
      `SELECT o.*, u.name as customer_name, u.phone, s.name as service_name 
       FROM orders o 
       JOIN users u ON o.user_id = u.id 
       JOIN services s ON o.service_id = s.id 
       WHERE o.decorator_id = $1 ORDER BY o.created_at DESC`,
      [decorator.rows[0].id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const result = await pool.query('UPDATE orders SET status = $1 WHERE id = $2 RETURNING *', [status, id]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
