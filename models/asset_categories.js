"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class AssetCategory extends Model {}

    AssetCategory.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },

            category_name: {
                type: DataTypes.STRING(150),
                allowNull: false,
            },

            status: {
                type: DataTypes.STRING(20),
                allowNull: false,
                defaultValue: "active",
            },
        },
        {
            sequelize,
            modelName: "AssetCategory",
            tableName: "asset_categories",
            createdAt: "created_at",
            updatedAt: "updated_at",
        }
    );

    return AssetCategory;
};