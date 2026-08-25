"use strict";

const {
  BRANCHES,
  DESIGNATIONS,
  ASSET_STATUS,
} = require("../helpers/constants");

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    // =====================================================
    // 1. ASSET CATEGORIES
    // =====================================================

    const categoryNames = [
      "Laptop",
      "Desktop",
      "Mobile",
      "Tablet",
      "Monitor",
      "Printer",
      "Keyboard",
      "Mouse",
    ];

    await queryInterface.bulkInsert(
      "asset_categories",
      categoryNames.map((category_name) => ({
        category_name,
        status: "active",
        created_at: now,
        updated_at: now,
      }))
    );

    // Get the ACTUAL IDs from database
    const categories = await queryInterface.sequelize.query(
      `
      SELECT id, category_name
      FROM asset_categories
      WHERE category_name IN (:categoryNames)
      `,
      {
        replacements: {
          categoryNames,
        },
        type: Sequelize.QueryTypes.SELECT,
      }
    );

    const categoryMap = {};

    categories.forEach((category) => {
      categoryMap[category.category_name] = category.id;
    });

    // =====================================================
    // 2. EMPLOYEES
    // =====================================================

    const employeeNames = [
      "James Anderson",
      "Oliver Bennett",
      "Emma Wilson",
      "Sophia Martinez",
      "Liam Thompson",
      "Charlotte Davis",
      "Noah Anderson",
      "Emily Johnson",
      "Lucas Martin",
      "Isabella Garcia",
      "Ethan Williams",
      "Mia Taylor",
      "Alexander Brown",
      "Amelia Clark",
      "Daniel Lewis",
      "Grace Walker",
      "Benjamin Hall",
      "Chloe Young",
      "William King",
      "Ella Wright",
    ];

    const employees = employeeNames.map((name, index) => {
      const employeeNumber = index + 1;

      return {
        name,
        email: `employee${employeeNumber}@company.com`,
        employee_code: `EMP${String(employeeNumber).padStart(3, "0")}`,
        designation: DESIGNATIONS[index % DESIGNATIONS.length],
        status: "active",
        created_at: now,
        updated_at: now,
      };
    });

    await queryInterface.bulkInsert("employees", employees);

    // Get ACTUAL employee IDs
    const employeeRows = await queryInterface.sequelize.query(
      `
      SELECT id, employee_code
      FROM employees
      WHERE employee_code IN (:employeeCodes)
      ORDER BY id
      `,
      {
        replacements: {
          employeeCodes: employees.map(
            (employee) => employee.employee_code
          ),
        },
        type: Sequelize.QueryTypes.SELECT,
      }
    );

    const employeeIds = employeeRows.map((employee) => employee.id);

    // =====================================================
    // 3. ASSETS
    // =====================================================

    const assetDefinitions = [
      ["Dell Latitude 5420", "Dell", 55000, "Laptop"],
      ["HP ProBook 440", "HP", 52000, "Laptop"],
      ["Lenovo ThinkPad E14", "Lenovo", 58000, "Laptop"],
      ["MacBook Air M2", "Apple", 95000, "Laptop"],
      ["MacBook Pro 14", "Apple", 145000, "Laptop"],
      ["Dell Inspiron 15", "Dell", 62000, "Laptop"],
      ["HP EliteBook 840", "HP", 78000, "Laptop"],
      ["Lenovo IdeaPad 5", "Lenovo", 60000, "Laptop"],

      ["iPhone 15", "Apple", 70000, "Mobile"],
      ["iPhone 16", "Apple", 80000, "Mobile"],
      ["Samsung Galaxy S24", "Samsung", 75000, "Mobile"],
      ["OnePlus 12", "OnePlus", 65000, "Mobile"],

      ["iPad Air", "Apple", 70000, "Tablet"],
      ["Samsung Galaxy Tab S9", "Samsung", 68000, "Tablet"],

      ["Dell 24 Monitor", "Dell", 18000, "Monitor"],
      ["LG 27 Monitor", "LG", 25000, "Monitor"],
      ["HP 24 Monitor", "HP", 16000, "Monitor"],
      ["Dell UltraSharp 27", "Dell", 42000, "Monitor"],

      ["Canon Laser Printer", "Canon", 22000, "Printer"],
      ["HP LaserJet Pro", "HP", 28000, "Printer"],

      ["Logitech MX Keys", "Logitech", 11000, "Keyboard"],
      ["Logitech K380", "Logitech", 3500, "Keyboard"],
      ["Dell Keyboard", "Dell", 3000, "Keyboard"],
      ["HP Keyboard", "HP", 2800, "Keyboard"],

      ["Logitech MX Master 3", "Logitech", 9000, "Mouse"],
      ["Dell Wireless Mouse", "Dell", 2500, "Mouse"],
      ["HP Wireless Mouse", "HP", 2200, "Mouse"],
      ["Lenovo Wireless Mouse", "Lenovo", 2400, "Mouse"],

      ["Dell OptiPlex 7090", "Dell", 68000, "Desktop"],
      ["HP ProDesk 600", "HP", 65000, "Desktop"],
      ["Lenovo ThinkCentre", "Lenovo", 62000, "Desktop"],
      ["Dell Precision 3660", "Dell", 125000, "Desktop"],
      ["HP Z2 Workstation", "HP", 135000, "Desktop"],
      ["Lenovo ThinkStation", "Lenovo", 120000, "Desktop"],

      ["iPhone 14", "Apple", 60000, "Mobile"],
      ["Samsung Galaxy S23", "Samsung", 60000, "Mobile"],
      ["OnePlus 11", "OnePlus", 55000, "Mobile"],

      ["iPad 10th Gen", "Apple", 45000, "Tablet"],
      ["Samsung Tab A8", "Samsung", 25000, "Tablet"],

      ["Dell 32 Monitor", "Dell", 38000, "Monitor"],
      ["LG 32 Monitor", "LG", 35000, "Monitor"],
      ["HP 27 Monitor", "HP", 23000, "Monitor"],

      ["Canon InkJet Printer", "Canon", 12000, "Printer"],
      ["Epson EcoTank Printer", "Epson", 18000, "Printer"],
      ["Brother Laser Printer", "Brother", 21000, "Printer"],

      ["Logitech Webcam", "Logitech", 7000, "Mouse"],
      ["HP Webcam", "HP", 5500, "Mouse"],

      ["Dell Docking Station", "Dell", 15000, "Monitor"],
      ["Lenovo Docking Station", "Lenovo", 14000, "Monitor"],
    ];

    const assets = assetDefinitions.map(
      (
        [asset_name, manufacturer, asset_price, category_name],
        index
      ) => {
        const assetNumber = index + 1;

        let status = ASSET_STATUS[0]; // available

        if (assetNumber % 13 === 0) {
          status = "scrapped";
        } else if (assetNumber % 11 === 0) {
          status = "in repair";
        } else if (assetNumber % 5 === 0) {
          status = "assigned";
        }

        return {
          asset_name,

          serial_number: `SN-${String(assetNumber).padStart(
            5,
            "0"
          )}`,

          asset_category: categoryMap[category_name],

          model: `${manufacturer} Model ${assetNumber}`,

          branch: BRANCHES[index % BRANCHES.length],

          asset_price,

          status,

          createdAt: now,
          updatedAt: now,
        };
      }
    );

    await queryInterface.bulkInsert("assets", assets);

    // Get ACTUAL asset IDs
    const assetRows = await queryInterface.sequelize.query(
      `
      SELECT id, serial_number
      FROM assets
      WHERE serial_number IN (:serialNumbers)
      ORDER BY id
      `,
      {
        replacements: {
          serialNumbers: assets.map(
            (asset) => asset.serial_number
          ),
        },
        type: Sequelize.QueryTypes.SELECT,
      }
    );

    // =====================================================
    // 4. ASSET HISTORY
    // =====================================================

    const history = [];

    for (let index = 0; index < assetRows.length; index++) {
      const assetRow = assetRows[index];
      const asset = assets[index];

      // Every asset starts with purchased event
      history.push({
        asset_id: assetRow.id,
        event_type: "purchased",
        employee_id: null,
        remark: "Initial asset purchase",
        createdAt: now,
        updatedAt: now,
      });

      // Assigned
      if (asset.status === "assigned") {
        const employeeId =
          employeeIds[index % employeeIds.length];

        history.push({
          asset_id: assetRow.id,
          event_type: "issued",
          employee_id: employeeId,
          remark: "Issued to employee",
          createdAt: now,
          updatedAt: now,
        });
      }

      // In repair
      if (asset.status === "in repair") {
        const employeeId =
          employeeIds[index % employeeIds.length];

        history.push({
          asset_id: assetRow.id,
          event_type: "returned",
          employee_id: employeeId,
          remark: "Returned for repair",
          createdAt: now,
          updatedAt: now,
        });
      }

      // Scrapped
      if (asset.status === "scrapped") {
        history.push({
          asset_id: assetRow.id,
          event_type: "scrapped",
          employee_id: null,
          remark: "Asset scrapped",
          createdAt: now,
          updatedAt: now,
        });
      }
    }

    await queryInterface.bulkInsert(
      "asset_history",
      history
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "asset_history",
      null,
      {}
    );

    await queryInterface.bulkDelete(
      "assets",
      null,
      {}
    );

    await queryInterface.bulkDelete(
      "employees",
      null,
      {}
    );

    await queryInterface.bulkDelete(
      "asset_categories",
      null,
      {}
    );
  },
};