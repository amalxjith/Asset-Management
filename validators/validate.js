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

exports.saveAssetsRules = [
  body('asset_name')
    .notEmpty().withMessage('Asset name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  
  body('serial_number')
    .notEmpty().withMessage('Sl.No is required'),

  body('asset_category')
    .notEmpty().withMessage('Category is required'),

  body('model')
    .notEmpty().withMessage('Model is required'),

  body('branch')
    .notEmpty().withMessage('Branch is required'),

  body('asset_price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a valid number')
];

exports.saveCategoryRules = [
  body('category_name')
    .notEmpty().withMessage('Category name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Category name must be between 2 and 100 characters'),
];