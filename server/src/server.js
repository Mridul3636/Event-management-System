const express = require('express');
const cors = require('cors');
const { initDB } = require('./config/db');
const { seedData } = require('./utils/seed');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/decorators', require('./routes/decorators'));
app.use('/api/services', require('./routes/services'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/premium', require('./routes/premium'));
app.use('/api/shop', require('./routes/shop'));
app.use('/api/categories', require('./routes/categories'));

const PORT = process.env.PORT || 5000;

initDB().then(() => {
  seedData();
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});
