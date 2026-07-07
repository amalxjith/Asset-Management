const express = require('express');
const router = express.Router();
const assetsController = require('../controllers/assets.controller');

router.get('/', assetsController.getAssetsData);
router.get('/stock', assetsController.getAssetStock);
router.get('/categories', assetsController.getAssetCategories);

module.exports = router;