const express = require("express");
const router = express.Router();
const path = require("path");
const multer = require("multer")

const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,path.join(__dirname,"../images"))
    },
    filename: function(req,file,cb){
        cb(null,new Date().getTime().toString() + file.originalname)
    }

})

const upload = multer({storage:storage})

router.post("/",upload.single("image"),(req,res)=>{
    res.status(200).json({message:"image uploaded"})
})


module.exports = router;