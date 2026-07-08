'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('assets', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      asset_name: {
        type: Sequelize.STRING
      },
      serial_number: {
        type: Sequelize.STRING,
        unique: true
      },
      asset_category: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'asset_categories',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      model: {
        type: Sequelize.STRING
      },
      branch: {
        type: Sequelize.STRING
      },
      asset_price: {
        type: Sequelize.DECIMAL
      },
      status: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: "available",
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
    await queryInterface.addIndex("assets", ["asset_category"]);
    await queryInterface.addIndex("assets", ["serial_number"]);
    await queryInterface.addIndex("assets", ["status"]);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('assets');
  }
};