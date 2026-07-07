const express = require('express');
const router = express.Router();
const employeesController = require('../controllers/employees.controller');

router.get('/', employeesController.index);
router.post('/saveEmployee', employeesController.saveEmployee);
router.get("/getEmployeeDetails/:id", employeesController.getEmployeeDetails);
router.get("/searchEmployees", employeesController.searchEmployees);
module.exports = router;