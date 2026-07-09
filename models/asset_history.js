'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AssetHistory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      AssetHistory.belongsTo(models.Asset, {
        foreignKey: "asset_id",
        as: "asset",
      });
      
      AssetHistory.belongsTo(models.Employee, {
        foreignKey: "employee_id",
        as: "employee",
      });
    }
  }
  AssetHistory.init({
    asset_id: DataTypes.INTEGER,
    event_type: DataTypes.STRING,
    employee_id: DataTypes.INTEGER,
    remark: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'AssetHistory',
    tableName: "asset_history",
  });
  return AssetHistory;
};