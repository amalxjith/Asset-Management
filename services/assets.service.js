const { AssetCategory, AssetHistory, Asset, Employee } = require("../models");
const { Op, fn, col } = require("sequelize");
const STATUS_MAP = {
  issued: "issued",
  returned: "available",
  scrapped: "scrapped",
};

class AssetService {
  async getAll() {
    const assets = await Asset.findAll({
      attributes: {
        exclude: ["createdAt", "updatedAt", "asset_category"],
      },
      include: [
        {
          model: AssetCategory,
          as: "category",
          attributes: ["category_name"],
        },
      ],
      order: [["id", "DESC"]],
      raw: true,
      nest: true,
    });
    return assets;
  }

  async getAllCategories() {
    const categories = await AssetCategory.findAll({
      attributes: {
        exclude: ["created_at", "updated_at"],
      },
      order: [["id", "DESC"]],
      raw: true,
    });
    return categories;
  }

  async createAsset(assetData) {
    const {
      asset_name,
      serial_number,
      asset_category,
      model,
      branch,
      asset_price,
    } = assetData;

    const assetExists = await Asset.findOne({ where: { serial_number } });

    if (assetExists) {
      const err = new Error("Asset already exists");
      err.statusCode = 400;
      err.field = "serial_number";
      throw err;
    }

    return await Asset.create({
      asset_name,
      serial_number,
      asset_category,
      model,
      branch,
      asset_price,
      status: "available",
    });
  }

  async updateAsset(assetData) {
    const {
      id,
      asset_name,
      serial_number,
      asset_category,
      model,
      branch,
      asset_price,
    } = assetData;

    const asset = await Asset.findByPk(id);

    if (!asset) {
      throw new Error("Asset not found");
    }

    const existingAsset = await Asset.findOne({
      where: {
        serial_number: serial_number,
        id: { [Op.ne]: id },
      },
    });

    if (existingAsset) {
      const err = new Error("Asset already exists");
      err.statusCode = 400;
      err.field = "serial_number";
      throw err;
    }

    await asset.update({
      asset_name,
      serial_number,
      asset_category,
      model,
      branch,
      asset_price,
    });

    return asset;
  }

  async getActiveCategories() {
    const categories = await AssetCategory.findAll({
      where: {
        status: "active",
      },
      attributes: {
        exclude: ["created_at", "updated_at"],
      },
      order: [["id", "DESC"]],
      raw: true,
    });
    return categories;
  }

  async createCategory(categoryData) {
    const { category_name } = categoryData;

    const categoryExists = await AssetCategory.findOne({
      where: { category_name },
    });
    if (categoryExists) {
      const err = new Error("Category already exists");
      err.statusCode = 400;
      err.field = "category_name";
      throw err;
    }

    return await AssetCategory.create({
      category_name,
    });
  }

  async getById(id) {
    const employee = await Asset.findByPk(id, {
      attributes: [
        "asset_name",
        "serial_number",
        "asset_category",
        "model",
        "branch",
        "asset_price",
      ],
      raw: true,
    });

    if (!employee) {
      throw new Error("Employee not found");
    }

    return employee;
  }

  async searchAssets(query) {
    const { search, type } = query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { asset_name: { [Op.like]: `%${search}%` } },
        { serial_number: { [Op.like]: `%${search}%` } },
        { model: { [Op.like]: `%${search}%` } },
      ];
    }

    if (type) {
      whereClause.asset_category = type;
    }

    const assets = await Asset.findAll({
      where: whereClause,
      attributes: { exclude: ["createdAt", "updatedAt"] },
      include: [
        { model: AssetCategory, as: "category", attributes: ["category_name"] },
      ],
      raw: true,
      nest: true,
    });

    const assetIds = assets.map((a) => a.id);
    // Step 2: get ALL history for these assets, ordered so latest comes first per asset
    const historyRows = await AssetHistory.findAll({
      where: { asset_id: assetIds },
      include: [
        { model: Employee, as: "employee", attributes: ["id", "name"] },
      ],
      order: [["createdAt", "DESC"]],
      raw: true,
      nest: true,
    });

    // Step 3: reduce to only the LATEST event per asset (first one encountered per asset_id, since sorted DESC)
    const latestEventMap = {};
    historyRows.forEach((row) => {
      if (!latestEventMap[row.asset_id]) {
        latestEventMap[row.asset_id] = row; // first time we see this asset_id = latest event, due to DESC order
      }
    });

    // Step 4: build issued_employee_name only if latest event is 'issue'
    return assets.map(({ category, ...rest }) => {
      const latest = latestEventMap[rest.id];

      let latestStatus = "available";
      let issuedEmployeeName = null;
      let issuedEmployeeId = null;

      if (latest) {
        latestStatus = STATUS_MAP[latest.event_type] || "available";

        if (latest.event_type === "issued") {
          issuedEmployeeName = latest.employee?.name || null;
          issuedEmployeeId = latest.employee?.id || null;
        }
      }

      return {
        ...rest,
        category_name: category.category_name,
        current_status: latestStatus,
        issued_employee_name: issuedEmployeeName,
        issued_employee_id: issuedEmployeeId,
      };
    });
  }

  async getStock() {
    const stock = await Asset.findAll({
      attributes: [
        "branch",
        [fn("COUNT", col("id")), "total_assets"],
        [fn("SUM", col("asset_price")), "total_value"],
      ],

      where: {
        status: "available",
      },

      group: ["branch"],
      order: [["branch", "ASC"]],
      raw: true,
    });

    const totalAssets = stock.reduce(
      (total, item) => total + Number(item.total_assets),
      0,
    );

    const totalValue = stock.reduce(
      (total, item) => total + Number(item.total_value),
      0,
    );

    return {
      stock,
      totalAssets,
      totalValue,
    };
  }
}

module.exports = new AssetService();
