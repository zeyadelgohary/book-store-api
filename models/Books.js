const Joi = require("joi");
const mongoose = require("mongoose")


const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
        minlength:3,
        maxlength:100
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        ref: "Author"
    },
    description:{
        type:String,
        required:true,
        minlength:3,
        trim:true
    },
    price:{
        type:Number,
        required:true,
        min:0,
    },
    cover:{
        type:String,
        required:true,
        enum:["soft cover" , "hard cover"]
    }
},{timestamps:true}
);

//Book model
const Book = mongoose.model("Book",bookSchema);


// validate create book
function ValidateCreateBook(obj){
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(100).required(),
        author: Joi.string().required(),
        price: Joi.number().min(0).required(),
        description:Joi.string().trim().min(3).required(),
        cover:Joi.string().valid("soft cover" , "hard cover").required(),
    });
    return schema.validate(obj);
}

// validate update book
function ValidateUpdateBook(obj){
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(100),
        author: Joi.string(),
        price: Joi.number().min(0),
        description:Joi.string().trim().min(3),
        cover:Joi.string().valid("soft cover" , "hard cover"),
    });
    return schema.validate(obj);
}

module.exports = {
    Book,
    ValidateCreateBook,
    ValidateUpdateBook
}
