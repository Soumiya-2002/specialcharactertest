// Import Mongoose
const mongoose = require('mongoose');

// Define the connection URL (replace with your actual URI)
// For local MongoDB: 'mongodb://127.0.0.1:27017/myapp'
// For MongoDB Atlas: Use the connection string from your Atlas account
const mongoURI = "mongodb://127.0.0.1:27017/myapp"; // Example local URI

// Async function to connect to the database
const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI, {
      // Optional: Add other connection options here if needed
      useUnifiedTopology: true, // Deprecated
      useNewUrlParser: true, // Deprecated
    });
    console.log(`MongoDB Connected: {conn.connection.host}`); // Optional: Log success
  } catch (error) {
    console.error(error.message);
    // Exit process with failure if connection fails
    process.exit(1);
  }
};

// Export the function to use in other files
module.exports = connectDB;