const express = require('express');
const { getShopItems, createShopOrder, getShopOrders } = require('../controllers/shopController');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.get('/items', getShopItems);
router.post('/orders', auth, createShopOrder);
router.get('/orders', auth, getShopOrders);

module.exports = router;
