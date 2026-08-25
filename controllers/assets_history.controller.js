const assetHistoryService = require("../services/asset_history.service");
const logger = require("../config/logger");

exports.getAssetHistory = async (req, res) => {
  res.render("assetsHistory/assets");
};
exports.searchHistory = async (req, res) => {
  const {search} = req.query;
  const assetsHistory = await assetHistoryService.getAll(search);
  const data = {
    title: "Assets",
    assetsHistory
  };
  res.json(data);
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