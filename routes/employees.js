const express = require('express');
const router = express.Router();
const employeesController = require('../controllers/employees.controller');
const validate = require('../middleware/validate');
const {
  submitEmployeeRules,
} = require('../validators/validate');

router.get('/', employeesController.index);
router.post('/saveEmployee', submitEmployeeRules, validate, employeesController.saveEmployee);
router.get("/getEmployeeDetails/:id", employeesController.getEmployeeDetails);
router.get("/searchEmployees", employeesController.searchEmployees);
module.exports = router;
