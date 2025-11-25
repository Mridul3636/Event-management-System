const express = require('express');
const { purchasePremium, getPremiumStatus } = require('../controllers/premiumController');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.post('/purchase', auth, purchasePremium);
router.get('/status', auth, getPremiumStatus);

module.exports = router;
