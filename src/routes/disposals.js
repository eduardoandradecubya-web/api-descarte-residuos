const express = require('express');
const router = express.Router();
const controller = require('../controllers/disposalsController');

router.post('/', controller.registerDisposal);
router.get('/', controller.getDisposals);

module.exports = router;
