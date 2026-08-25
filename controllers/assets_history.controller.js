const e = require("express");
const assetsService = require("../services/assets.service");
const assetHistoryService = require("../services/asset_history.service");
const logger = require("../config/logger");
const constants = require("../helpers/constants");
const employeeService = require("../services/employee.service");

exports.getAssetHistory = async (req, res) => {
  const assetsHistory = await assetHistoryService.getAll();
  const data = {
    title: "Assets",
    assetsHistory
  };
  res.render("assetsHistory/assets", data);
};

exports.manageAsset = async (req, res) => {
  try {

    const assetData = req.body;
    await assetHistoryService.addToHistory(assetData);

    res.json({ message: `Asset ${assetData.event_type} successfully` });
    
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