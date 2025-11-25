const { pool } = require('../config/db');

exports.getAllDecorators = async (req, res) => {
  const { thana, category, minPrice, maxPrice, minRating, sort } = req.query;
  let query = `SELECT d.*, u.name, u.phone FROM decorators d JOIN users u ON d.user_id = u.id WHERE d.nid_verified = true`;
  const params = [];

  if (thana) {
    params.push(thana);
    query += ` AND d.thana = $${params.length}`;
  }

  if (minRating) {
    params.push(minRating);
    query += ` AND d.rating >= $${params.length}`;
  }

  if (sort === 'rating') query += ' ORDER BY d.rating DESC';
  else if (sort === 'popular') query += ' ORDER BY d.total_reviews DESC';
  else query += ' ORDER BY RANDOM()';

  try {
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDecoratorById = async (req, res) => {
  const { id } = req.params;
  const userId = req.user?.id;

  try {
    if (userId) {
      const userResult = await pool.query('SELECT premium_views FROM users WHERE id = $1', [userId]);
      if (userResult.rows[0].premium_views <= 0) {
        return res.status(403).json({ error: 'No premium views left. Purchase more to continue.' });
      }

      const viewCount = await pool.query(
        'SELECT COUNT(*) FROM profile_views WHERE user_id = $1 AND decorator_id = $2',
        [userId, id]
      );

      if (viewCount.rows[0].count >= 3 && userResult.rows[0].premium_views <= 3) {
        await pool.query('UPDATE users SET premium_views = premium_views - 1 WHERE id = $1', [userId]);
      }

      await pool.query('INSERT INTO profile_views (user_id, decorator_id) VALUES ($1, $2)', [userId, id]);
    }

    const decorator = await pool.query(
      `SELECT d.*, u.name, u.email, u.phone FROM decorators d JOIN users u ON d.user_id = u.id WHERE d.id = $1`,
      [id]
    );

    const services = await pool.query('SELECT * FROM services WHERE decorator_id = $1', [id]);
    const portfolio = await pool.query('SELECT * FROM portfolio WHERE decorator_id = $1', [id]);
    const reviews = await pool.query(
      `SELECT r.*, u.name FROM reviews r JOIN users u ON r.user_id = u.id WHERE r.decorator_id = $1 ORDER BY r.created_at DESC`,
      [id]
    );

    res.json({ ...decorator.rows[0], services: services.rows, portfolio: portfolio.rows, reviews: reviews.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateDecorator = async (req, res) => {
  const { company_name, description, logo_url, cover_url, thana, location } = req.body;
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `UPDATE decorators SET company_name = $1, description = $2, logo_url = $3, cover_url = $4, thana = $5, location = $6 
       WHERE user_id = $7 RETURNING *`,
      [company_name, description, logo_url, cover_url, thana, JSON.stringify(location), userId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.verifyNID = async (req, res) => {
  const { nid_url } = req.body;
  const userId = req.user.id;

  try {
    await pool.query('UPDATE decorators SET nid_url = $1, nid_verified = true WHERE user_id = $2', [nid_url, userId]);
    res.json({ message: 'NID verified successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
