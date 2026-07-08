"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Asset extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Asset.belongsTo(models.AssetCategory, {
        foreignKey: "asset_category",
        as: "category",
      });
    }
  }
  Asset.init(
    {
      asset_name: DataTypes.STRING,
      serial_number: DataTypes.STRING,
      asset_category: DataTypes.INTEGER,
      model: DataTypes.STRING,
      branch: DataTypes.STRING,
      asset_price: DataTypes.DECIMAL,
      status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "available",
      },
    },
    {
      sequelize,
      modelName: "Asset",
      tableName: "assets",
    },
  );
  return Asset;
};
