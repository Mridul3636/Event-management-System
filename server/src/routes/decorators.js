const express = require('express');
const { getAllDecorators, getDecoratorById, updateDecorator, verifyNID } = require('../controllers/decoratorController');
const { auth, decoratorAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/', getAllDecorators);
router.get('/:id', auth, getDecoratorById);
router.put('/profile', auth, decoratorAuth, updateDecorator);
router.post('/verify-nid', auth, decoratorAuth, verifyNID);

module.exports = router;
