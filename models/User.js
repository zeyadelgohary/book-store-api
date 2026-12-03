const Joi = require("joi");
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const passwordComplexity = require("joi-password-complexity")

const UserSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        minlength:10,
        maxlength:80,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:8,
        trim:true
    },
    userName:{
        type:String,
        required:true,
        minlength:3,
        maxlength:30,
        trim:true
    },
    isAdmin:{
        type:Boolean,
        default:false
    }
},{timestamps:true});

UserSchema.methods.generateToken = function(){
    return jwt.sign({ id: this._id , isAdmin: this.isAdmin },process.env.JWT_SECRET_KEY);
}


//User Model
const User = mongoose.model("User",UserSchema);

function validateRegisterUser(obj){
    const schema = Joi.object({
        email: Joi.string().trim().min(10).max(80).required().email(),
        password: passwordComplexity().required(),
        userName: Joi.string().trim().min(3).max(30).required(),

    });
    return schema.validate(obj);
}

function validateLoginUser(obj){
    const schema = Joi.object({
        email:Joi.string().trim().min(10).max(80).required().email(),
        password:Joi.string().trim().min(3).required(),
    });
    return schema.validate(obj);
}

function validateChangePassword(obj){
    const schema = Joi.object({
        password:Joi.string().trim().min(3).required(),
    });
    return schema.validate(obj);
}

function validateUpdateUser(obj){
    const schema = Joi.object({
        email:Joi.string().trim().min(10).max(80).email(),
        password:Joi.string().trim().min(3),
        userName:Joi.string().trim().min(3).max(30),
    });
    return schema.validate(obj);
}


module.exports = {
    User,
    validateRegisterUser,
    validateLoginUser,
    validateUpdateUser,
    validateChangePassword,
};