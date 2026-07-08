const { DESIGNATIONS } = require("../helpers/constants");
const employeeService = require("../services/employee.service");
const logger = require("../config/logger");

exports.index = async (req, res) => {
  const employees = await employeeService.getAll();

  const data = {
    title: "Employees",
    designations: DESIGNATIONS,
    employees,
  };
  console.log(data, "data");
  res.render("employees/index", data);
};

exports.saveEmployee = async (req, res) => {
  try {
    if (req.body.id) {
      await employeeService.updateEmployee(req.body);
      res.json({ message: "Employee updated successfully" });
      return;
    }

    await employeeService.addEmployee(req.body);
    res.json({ message: "Employee added successfully" });
  } catch (error) {
    logger.error("Error adding employee:", error);
    if (error.field) {
      return res
        .status(error.statusCode)
        .json({ errors: [{ field: error.field, message: error.message }] });
    }
    res.status(500).json({ message: error.message });
  }
};

exports.getEmployeeDetails = async (req, res, next) => {
  try {
    const employee = await employeeService.getById(req.params.id);
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

exports.searchEmployees = async (req, res, next) => {
  try {
    const search = req.query.search || "";
    const employees = await employeeService.searchEmployees(search);
    res.json(employees);
  } catch (error) {
    next(error);
  }
};
