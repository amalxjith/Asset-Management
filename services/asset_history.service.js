const { AssetHistory, Asset, AssetCategory, Employee } = require("../models");
const { Op } = require("sequelize");

class AssetHistoryService {
  async getAll(search) {
    const assetWhere = {};

    if (search) {
      assetWhere[Op.or] = [
        {
          asset_name: {
            [Op.iLike]: `%${search}%`,
          },
        },
        {
          serial_number: {
            [Op.iLike]: `%${search}%`,
          },
        },
      ];
    }

    const assets = await AssetHistory.findAll({
      attributes: {
        exclude: ["createdAt", "updatedAt", "asset_category"],
      },

      include: [
        {
          model: Asset,
          as: "asset",
          where: assetWhere,

          include: [
            {
              model: AssetCategory,
              as: "category",
              attributes: ["category_name"],
            },
          ],
        },

        {
          model: Employee,
          as: "employee",
          attributes: ["name"],
        },
      ],

      order: [["id", "DESC"]],

      raw: true,
      nest: true,
    });

    return assets;
  }
  async addToHistory(assetInfo) {
    const { asset_id, event_type, employee_id, remark } = assetInfo;

    return await AssetHistory.create({
      asset_id,
      event_type,
      employee_id,
      remark,
    });
  }
}

module.exports = new AssetHistoryService();
