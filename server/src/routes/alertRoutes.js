const express = require('express');
const alertController = require('../controllers/alertController');

const router = express.Router();

router.get('/', alertController.getAlerts);
router.post('/', alertController.createAlert);
router.put('/:id', alertController.updateAlert);
router.delete('/:id', alertController.deleteAlert);

module.exports = router;

