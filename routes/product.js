const express = require('express');
const router = express.Router();
const controller = require('../controllers/product'); // Assuming you have a controller file

// Define routes and link them to controller functions
router.get('/products/search', controller.getAllProducts); 
module.exports = router;
