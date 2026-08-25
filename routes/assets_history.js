const express = require('express');
const router = express.Router();
const assetsHistoryController = require('../controllers/assets_history.controller');
const validate = require('../middleware/validate');
// const { returnAssetRules } = require('../validators/validate');

router.get('/', assetsHistoryController.getAssetHistory);
router.get('/searchHistory', assetsHistoryController.searchHistory);
router.post('/manageAsset', assetsHistoryController.manageAsset);

module.exports = router;