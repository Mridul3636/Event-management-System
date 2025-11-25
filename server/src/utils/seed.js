const { pool } = require('../config/db');

const seedData = async () => {
  try {
    // Seed Categories
    await pool.query(`
      INSERT INTO categories (name, icon_url) VALUES
      ('Wedding', '💒'),
      ('Birthday', '🎂'),
      ('Corporate Event', '🏢'),
      ('Photography', '📸'),
      ('Catering', '🍽️'),
      ('Stage Decoration', '🎭'),
      ('Lighting', '💡'),
      ('Floral Decoration', '🌸')
      ON CONFLICT DO NOTHING;
    `);

    // Seed Shop Items
    await pool.query(`
      INSERT INTO shop_items (name, category, price, stock, image_url, description) VALUES
      ('LED Stage Lights', 'Lighting', 5000, 20, 'https://via.placeholder.com/300', 'Professional LED stage lighting'),
      ('Flower Bouquet', 'Flowers', 1500, 50, 'https://via.placeholder.com/300', 'Fresh flower arrangements'),
      ('Sound System', 'Audio', 15000, 10, 'https://via.placeholder.com/300', 'Professional sound system'),
      ('Stage Backdrop', 'Stage', 8000, 15, 'https://via.placeholder.com/300', 'Customizable stage backdrop'),
      ('Balloon Decoration', 'Decoration', 2000, 100, 'https://via.placeholder.com/300', 'Colorful balloon sets'),
      ('Table Centerpiece', 'Decoration', 800, 60, 'https://via.placeholder.com/300', 'Elegant table decorations')
      ON CONFLICT DO NOTHING;
    `);

    console.log('✅ Database seeded successfully');
  } catch (err) {
    console.error('❌ Seed error:', err);
  }
};

module.exports = { seedData };
