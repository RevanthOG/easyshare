require('dotenv').config();
const mongoose = require('mongoose');

// Database connection
  
    //this url may contain passwords and some confidentials and it is not a good idea to provide them directly in url so save them in dotenv
    // "process.env.MONGO_CONNECTION_UR" comes from .env file
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_CONNECTION_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Database connected');
  } catch (error) {
    console.error('Database connection error:', error);
    // Exit the process if database connection fails
    process.exit(1);
  }
}

module.exports = connectDB;


