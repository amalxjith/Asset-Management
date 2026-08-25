const express = require('express');
const router = express.Router();
const assetsController = require('../controllers/assets.controller');
const validate = require('../middleware/validate');
const {
  saveCategoryRules,
  saveAssetsRules
} = require('../validators/validate');

router.get('/', assetsController.getAssetsData);
router.post('/saveAsset', saveAssetsRules, validate, assetsController.saveAsset);
router.get('/stock', assetsController.getStock);
router.get('/getStockData', assetsController.getStockData);
router.get('/categories', assetsController.getAssetCategories);
router.post('/saveCategory', saveCategoryRules, validate, assetsController.saveCategory);
router.get("/getAssetDetails/:id", assetsController.getAssetDetails);
router.get("/searchAssets", assetsController.searchAssets);

module.exports = router;