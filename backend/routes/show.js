
const router = require('express').Router();
const File = require('../models/file')

router.get('/:uuid',async(req,res)=>{
    try{
        const file = await File.findOne({uuid: req.params.uuid});

        if(!file){
            return res.render('download',{error:'Link has been expired'});  // render download page with message

        }
        return res.render('download',{  //data to be rendered on download page
            uuid: file.uuid,
            fileName: file.filename,
            fileSize: file.size,
            downloadLink: `${process.env.APP_BASE_URL}/files/download/${file.uuid}`
            //ex: http://localhost:3000/files/download/392938ddf3e-wqe3e89dff
        });
    }
    catch(err){
        return res.render('download',{error:'Something went wrong'});  // render download page with error message
    }

});


module.exports = router;