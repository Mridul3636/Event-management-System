const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const initDB = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'customer',
        phone VARCHAR(20),
        location JSONB,
        premium_views INT DEFAULT 3,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS decorators (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) ON DELETE CASCADE,
        company_name VARCHAR(255) NOT NULL,
        description TEXT,
        logo_url VARCHAR(500),
        cover_url VARCHAR(500),
        nid_verified BOOLEAN DEFAULT FALSE,
        nid_url VARCHAR(500),
        rating DECIMAL(2,1) DEFAULT 0,
        total_reviews INT DEFAULT 0,
        location JSONB,
        thana VARCHAR(100),
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS services (
        id SERIAL PRIMARY KEY,
        decorator_id INT REFERENCES decorators(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        price DECIMAL(10,2) NOT NULL,
        discount INT DEFAULT 0,
        description TEXT,
        image_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS portfolio (
        id SERIAL PRIMARY KEY,
        decorator_id INT REFERENCES decorators(id) ON DELETE CASCADE,
        image_url VARCHAR(500) NOT NULL,
        title VARCHAR(255),
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        decorator_id INT REFERENCES decorators(id),
        service_id INT REFERENCES services(id),
        status VARCHAR(50) DEFAULT 'pending',
        total_amount DECIMAL(10,2),
        payment_status VARCHAR(50) DEFAULT 'unpaid',
        event_date DATE,
        event_location TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS premium_purchases (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        views_purchased INT NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        payment_status VARCHAR(50) DEFAULT 'completed',
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS shop_items (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        price DECIMAL(10,2) NOT NULL,
        discount INT DEFAULT 0,
        stock INT DEFAULT 0,
        image_url VARCHAR(500),
        description TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS shop_orders (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        items JSONB NOT NULL,
        total_amount DECIMAL(10,2),
        status VARCHAR(50) DEFAULT 'pending',
        payment_status VARCHAR(50) DEFAULT 'unpaid',
        delivery_address TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        icon_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS profile_views (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        decorator_id INT REFERENCES decorators(id),
        viewed_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        decorator_id INT REFERENCES decorators(id),
        order_id INT REFERENCES orders(id),
        rating INT CHECK (rating >= 1 AND rating <= 5),
        comment TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('Database initialized successfully');
  } finally {
    client.release();
  }
};

module.exports = { pool, initDB };
