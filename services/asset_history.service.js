const { AssetHistory, Asset } = require("../models");
const { Op } = require("sequelize");

class AssetHistoryService {
  async getAll() {
    const assets = await AssetHistory.findAll({
      attributes: {
        exclude: ["createdAt", "updatedAt", "asset_category"],
      },
      include: [
        {
          model: Asset,
          as: "asset",
        },
      ],
      order: [["id", "DESC"]],
      raw: true,
      nest: true,
    });
    return assets;
  }

  async addToHistory(assetInfo) {

    const { asset_id,event_type, employee_id, remark } = assetInfo

    return await AssetHistory.create({
      asset_id,
      event_type,
      employee_id,
      remark,
    });

  }
}

module.exports = new AssetHistoryService();
