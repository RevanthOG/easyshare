const router = require('express').Router();
const File = require('../models/file');



router.get('/:uuid',async(req,res) => {
    const file = await File.findOne({uuid : req.params.uuid});

    if(!file){
        return res.render('download',{error:'Link has been expired'});  // render download page with message

    }
    const filePath = `${__dirname}/../${file.path}`;  //url to download the file
    res.download(filePath);     //to download the file
});


module.exports = router;