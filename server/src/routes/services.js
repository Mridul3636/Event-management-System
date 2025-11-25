const express = require('express');
const { addService, getServices, addPortfolio } = require('../controllers/serviceController');
const { auth, decoratorAuth } = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, decoratorAuth, addService);
router.get('/', getServices);
router.post('/portfolio', auth, decoratorAuth, addPortfolio);

module.exports = router;
