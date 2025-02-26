const Joi = require("joi");
const mongoose = require("mongoose")

const Authorschema = new mongoose.Schema({
    FirstName:{
        type: String,
        required: true,
        trim: true,
        minlength:3,
        maxlength:150,
    },
    LastName:{
        type: String,
        required: true,
        trim: true,
        minlength:3,
        maxlength:150,
    },
    Nationality:{
        type: String,
        required: true,
        trim: true,
        minlength:3,
        maxlength:100,
    },
    image:{
        type: String,
        default: "avatar.png"
    }
},{
   timestamps: true 
}
)
const Author = mongoose.model("Author",Authorschema);



function ValidateCreateAuthor(obj){
    const schema = Joi.object({
        FirstName: Joi.string().trim().min(3).max(150).required(),
        LastName: Joi.string().trim().min(3).max(150).required(),
        Nationality: Joi.string().trim().min(3).max(100).required(),
        image:Joi.string().trim(),


    });
    return schema.validate(obj);
}

function ValidateUpdateAuthor(obj){
    const schema = Joi.object({
        FirstName: Joi.string().trim().min(3).max(150),
        LastName: Joi.string().trim().min(3).max(150),
        Nationality: Joi.string().trim().min(3).max(100),
        image:Joi.string().trim(),

    });
    return schema.validate(obj);
}



module.exports = {
    Author,
    ValidateCreateAuthor,
    ValidateUpdateAuthor
}
