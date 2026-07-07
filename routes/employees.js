const express = require('express');
const router = express.Router();
const employeesController = require('../controllers/employees.controller');

router.get('/', employeesController.index);
router.get('/getEmployeesData', employeesController.getEmployeesData);
router.post('/addEmployee', employeesController.addEmployee);

module.exports = router;