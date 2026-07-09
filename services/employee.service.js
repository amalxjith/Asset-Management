const { Employee } = require("../models");
const { Op } = require("sequelize");

class EmployeeService {
  async getAll() {
    const employees = await Employee.findAll({
      attributes: {
        exclude: ["created_at", "updated_at"],
      },
      order: [["id", "DESC"]],
      raw: true,
    });
    return employees;
  }

  async addEmployee(employeeData) {
    const { name, email, employeeId, designation } = employeeData;

    const emailExists = await Employee.findOne({ where: { email } });
    if (emailExists) {
      const err = new Error("Email already exists");
      err.statusCode = 400;
      err.field = "email";
      throw err;
    }

    return await Employee.create({
      name,
      email,
      employee_code: employeeId,
      status: "active",
      designation,
    });
  }

  async getById(id) {
    const employee = await Employee.findByPk(id, {
      attributes: [
        "id",
        "name",
        "email",
        "employee_code",
        "designation",
        "status",
      ],
      raw: true,
    });

    if (!employee) {
      throw new Error("Employee not found");
    }

    return employee;
  }

  async updateEmployee(employeeData) {
    const { id, name, email, employeeId, designation } = employeeData;
    const employee = await Employee.findByPk(id);
    if (!employee) {
      throw new Error("Employee not found");
    }
    const existingEmployee = await Employee.findOne({
      where: {
        email: email,
        id: { [Op.ne]: id },
      },
    });

    if (existingEmployee) {
      const err = new Error("Email already exists");
      err.statusCode = 400;
      err.field = "email";
      throw err;
    }

    await employee.update({
      name,
      email,
      employee_code: employeeId,
      designation,
    });
    return employee;
  }

  async searchEmployees(search) {
    console.log(search,'search');

    const employees = await Employee.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { employee_code: { [Op.like]: `%${search}%` } },
        ],
      },
      attributes: {
        exclude: ["created_at", "updated_at"],
      },
      raw: true,
    });
    return employees;
  }

  async getActiveEmployees() {
    const employees = await Employee.findAll({
      where: {
        status: "active",
      },
      attributes: {
        exclude: ["created_at", "updated_at"],
      },
      order: [["id", "DESC"]],
      raw: true,
    });
    return employees;
  }
}

module.exports = new EmployeeService();
