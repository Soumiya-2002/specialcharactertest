// server.js (or app.js)
const express = require('express'); // Example: If using Express
const connectDB = require('./db/config'); // Path to your db.js file
const product = require('./routes/product')
// Initialize Express app (if using)
const app = express();
const cors = require('cors'); // Import the cors module
app.use(cors()); // Use the cors middleware for all routes

// Call the function to connect the database
connectDB();

// Middleware
app.use(express.json()); // For parsing JSON request bodies

// Use the defined routes
app.use('/api', product); // All routes in itemRoutes will be prefixed with /api

// ... rest of your server code (routes, middleware, etc.)

// Start the server (if using Express)
const PORT =5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});