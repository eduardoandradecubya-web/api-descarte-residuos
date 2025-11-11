const express = require('express');
const router = express.Router();
const controller = require('../controllers/pointsController');

router.post('/', controller.createPoint);
router.get('/', controller.getPoints);

module.exports = router;
