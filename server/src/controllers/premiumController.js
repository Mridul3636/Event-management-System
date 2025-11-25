const { pool } = require('../config/db');

exports.purchasePremium = async (req, res) => {
  const { amount } = req.body;
  const userId = req.user.id;
  const views = amount === 100 ? 10 : Math.floor(amount / 10);

  try {
    await pool.query('UPDATE users SET premium_views = premium_views + $1 WHERE id = $2', [views, userId]);
    await pool.query(
      'INSERT INTO premium_purchases (user_id, views_purchased, amount) VALUES ($1, $2, $3)',
      [userId, views, amount]
    );
    
    const result = await pool.query('SELECT premium_views FROM users WHERE id = $1', [userId]);
    res.json({ message: 'Premium views purchased', premium_views: result.rows[0].premium_views });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPremiumStatus = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await pool.query('SELECT premium_views FROM users WHERE id = $1', [userId]);
    res.json({ premium_views: result.rows[0].premium_views });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
