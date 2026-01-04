const {body} = require('express-validator');
exports.createCourse=[
    body('course_name')
    .notEmpty().withMessage('Course name is required')
    .isLength({ min: 2 }).withMessage('Course name must be at least 2 characters'),
  body('fees')
    .notEmpty().withMessage('Fees is required')
    .isInt({ min: 1 }).withMessage('Input a valid number'),
  body('duration')
    .notEmpty().withMessage('Duration is required')
    .isInt({min:1}).withMessage('Duration must be a valid integer'),
  body('end_day')
    .isDate().withMessage('End day must be a valid date'),
]
const {param} = require('express-validator');
exports.getCourse=[
   param("id")
  .notEmpty().withMessage("ID is required")
  .isInt().withMessage("ID must be a number")
]
