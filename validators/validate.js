const { body, param } = require('express-validator');

exports.submitEmployeeRules = [
  body('name')
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),

  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email address'),

  body('employeeId')
    .notEmpty().withMessage('Employee ID is required'),

  body('designation')
    .notEmpty().withMessage('Designation is required')
];