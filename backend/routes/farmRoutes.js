const express = require('express');
const farmController = require('../controllers/farmController');
const router = express.Router();

// Get all farms with summary NDVI status
router.get('/', farmController.getAllFarms);
// Get one farm by id with NDVI history
router.get('/:id', farmController.getFarm);
// Create a new farm record and fetch NDVI summary
router.post('/', farmController.createFarm);

module.exports = router;