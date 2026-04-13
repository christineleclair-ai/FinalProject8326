const mongoose = require('mongoose'); 
require('dotenv').config(); 

//gets dbURI from dotenv file so dbURI is not directly in the code
const dbURI = process.env.DB_URI;  

//sets up database connection 
mongoose.connect(dbURI); 
// If database connects successfully
mongoose.connection.on('connected', () => {
    console.log('Mongoose connected to ' + dbURI); 
    }); 
//if database has connection error 
mongoose.connection.on('error', (err) => {
   console.log('Mongoose connection error: ' + err);
    });
//prints message when database is disconnected
mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
    });

// SIGNIT = signal from OS that the process is terminated
// This closes the database connection properly when app is closed 
process.on('SIGINT', () => {
  mongoose.connection.close(() => {
    console.log('Mongoose disconnected through app termination');
    process.exit(0);
  });
});

//allows other files to use the same instance without reconnecting 
module.exports = mongoose; 

