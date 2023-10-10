const express = require('express');
const app = express();
const path = require('path');



const PORT = process.env.PORT || 3000;
app.use(express.static('public'));  // telling express to go and look for css file in public folder
app.use(express.json());  //telling express to get the json data from send mail router
const connectDB = require('./config/db');
const fileRoutes = require('./routes/files');
const exp = require('constants');
const cors =require('cors');

//cors setup
const corsOptions = {
  origin : process.env.ALLOWED_CLIENTS
}


connectDB(); // Establish MongoDB connection




app.use(cors(corsOptions));

//Template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//Routes
app.use('/api/files', fileRoutes); // router to upload files
app.use('/files',require('./routes/show')); //router to render the download page 
app.use('/files/download',require('./routes/download'));  //router to download the file




app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
