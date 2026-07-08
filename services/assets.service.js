const { AssetCategory, Asset } = require("../models");
const { Op } = require("sequelize");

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
      attributes: {
        exclude: ["createdAt", "updatedAt"],
      },
      include: [
        {
          model: AssetCategory,
          as: "category",
          attributes: ["category_name"],
        },
      ],
      raw: true,
      nest: true,
    });

    return assets.map(({ category, ...rest }) => ({
      ...rest,
      category_name: category.category_name,
    }));
  }
}

module.exports = new AssetService();
