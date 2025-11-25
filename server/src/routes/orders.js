const express = require('express');
const { createOrder, getUserOrders, getDecoratorOrders, updateOrderStatus } = require('../controllers/orderController');
const { auth, decoratorAuth } = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, createOrder);
router.get('/user', auth, getUserOrders);
router.get('/decorator', auth, decoratorAuth, getDecoratorOrders);
router.put('/:id', auth, updateOrderStatus);

module.exports = router;
