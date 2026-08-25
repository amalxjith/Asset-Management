const e = require("express");
const assetsService = require("../services/assets.service");
const assetHistoryService = require("../services/asset_history.service");
const logger = require("../config/logger");
const constants = require("../helpers/constants");
const employeeService = require("../services/employee.service");

exports.getAssetsData = async (req, res) => {
  const assets = await assetsService.getAll();
  const categories = await assetsService.getActiveCategories();
  const employees = await employeeService.getActiveEmployees();
  const data = {
    title: "Assets",
    assets,
    categories,
    employees,
    branches: constants.BRANCHES,
  };
  res.render("assets/assets", data);
};

exports.saveAsset = async (req, res) => {
  try {
    const assetData = req.body;

    if (assetData.id) {
      await assetsService.updateAsset(assetData);
      res.json({ message: "Asset updated successfully" });
      return;
    }

    let asset = await assetsService.createAsset(assetData);
    asset = asset.toJSON()

    const history = {
      asset_id:asset.id,
      event_type:'purchased'
    }
    await assetHistoryService.addToHistory(history);
    res.json({ message: "Asset added successfully" });
    
  } catch (error) {

    logger.error("Error adding asset:", error);
    
    if (error.field) {
      return res
        .status(error.statusCode)
        .json({ errors: [{ field: error.field, message: error.message }] });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.getStock = async (req, res) => {
  res.render("assets/stock");
};

exports.getStockData = async (req, res) => {
  const stock = await assetsService.getStock();
  res.json(stock);
};

exports.getAssetCategories = async (req, res) => {
  const categories = await assetsService.getAllCategories();

  res.render("assets/categories", { data: categories });
};

exports.saveCategory = async (req, res) => {
  try {
    const categoryData = {
      category_name: req.body.category_name,
    };
    const newCategory = await assetsService.createCategory(categoryData);
    res.json({ success: true, data: newCategory });
  } catch (error) {
    logger.error("Error adding category:", error);
    if (error.field) {
      return res
        .status(error.statusCode)
        .json({ errors: [{ field: error.field, message: error.message }] });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAssetDetails = async (req, res, next) => {
  try {
    const asset = await assetsService.getById(req.params.id);
    res.json(asset);
  } catch (error) {
    next(error);
  }
};

exports.searchAssets = async (req, res, next) => {
  try {
    const search = req.query;
    const assets = await assetsService.searchAssets(search);
    res.json(assets);
  } catch (error) {
    next(error);
  }
};
