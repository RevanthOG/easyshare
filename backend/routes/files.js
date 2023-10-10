const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const File = require('../models/file');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 1000000 * 100 }
}).single('myfile');


//////////////////////////////  router to upload files  //////////////////////////////


router.post('/', async (req, res) => {
    //store file
  try {
    upload(req, res, async (err) => {
        //validate request
      if (err) {
        return res.status(500).send({ error: err.message });
      }

      if (!req.file) {
        return res.json({ error: 'All fields are required' });
      }
      //store into database 
      const file = new File({
        filename: req.file.filename,
        uuid: uuidv4(),
        path: req.file.path,
        size: req.file.size
      });

      console.log('File object:', file);

      const response = await file.save();
      return res.json({ file: `${process.env.APP_BASE_URL}/files/${response.uuid}` });
      //http://localhost:3000/files/394823rfer-3q9r8739rdf
    });
  } catch (error) {
    console.error('Error saving file to database:', error);
    return res.status(500).json({ error: 'Unable to save file to database' });
  }

  //response link
});



/////////////////////////////// router to send email ///////////////////////////////////


router.post('/send',async(req,res) => {

  const {uuid,emailTo, emailFrom } = req.body;

//validate request

try {
  if(!uuid || !emailFrom || !emailTo){
    return res.status(422).send({error : "All fields are required"});
  }

  //Get data from database
  const file = await File.findOne({uuid : uuid});

  if(file.sender){  //if the file is already sent 
    return res.status(422).send({error : "E-mail already sent"});
  }
  else{
    file.sender = emailFrom;
    file.receiver = emailTo;
    const response = await file.save();
  
    //send Mail imported from services
  
    const sendMail = require('../services/emailService');
  
    sendMail({
      from: emailFrom,
      to: emailTo,
      subject: "Inshare file sharing",
      text: `${emailFrom} shared a file with you`,
      html: require('../services/emailTemplate')({
        emailFrom: emailFrom,
        downloadLink: `${process.env.APP_BASE_URL}/files/${file.uuid}`,
        size: parseInt(file.size / 1000) + 'KB',
        expires: '24 hours'
      })
    });

    return res.send({succes: true});
  }



} catch (error) {
  return res.send("err in sending mail");
}


});




module.exports = router;
