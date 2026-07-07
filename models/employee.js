"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Employee extends Model {}

    Employee.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },

            name: {
                type: DataTypes.STRING(150),
                allowNull: false,
            },

            email: {
                type: DataTypes.STRING(150),
                allowNull: false,
                unique: true,
                validate: {
                    isEmail: true,
                },
            },

            employee_code: {
                type: DataTypes.STRING(20),
                allowNull: false,
                unique: true,
            },

            designation: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },

            status: {
                type: DataTypes.STRING(20),
                allowNull: false,
                defaultValue: "ACTIVE",
            },
        },
        {
            sequelize,
            modelName: "Employee",
            tableName: "employees",
            createdAt: "created_at",
            updatedAt: "updated_at",
        }
    );

    return Employee;
};