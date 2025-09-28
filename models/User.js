const mongoose = require("mongoose");
const Joi = require("joi");
const jwt = require("jsonwebtoken")

// User Modele Schema
const UserSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            trim: true,
            minlength: 5,
            maxlength: 100,
            unique: true,
        },
        username: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 200,
        },
        password: {
            type: String,
            required: true,
            trim: true,
            minlength: 6,
        },
        isAdmin: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

UserSchema.methods.generateToken = function(){
    return jwt.sign({id : this._id,isAdmin : this.isAdmin},process.env.JWT_SECRET_KEY);
}

// User Modele
const User = mongoose.model("User", UserSchema);

// Validate User Create 
function validateCreateUser(obj) {
    const schema = Joi.object({
        email: Joi.string().trim().min(5).max(100).required(),
        username: Joi.string().trim().min(2).max(200).required(),
        password: Joi.string().trim().min(6).required(),
    });
    return schema.validate(obj);
}

// Validate User Update
function validateUpdateUser(obj) {
    const schema = Joi.object({
        email: Joi.string().trim().min(5).max(100),
        username: Joi.string().trim().min(2).max(200),
        password: Joi.string().trim().min(6),

    });
    return schema.validate(obj);
}

// Validate User Login
function validateLoginUser(obj) {
    const schema = Joi.object({
        email: Joi.string().trim().min(5).max(100).required(),
        password: Joi.string().trim().min(6).required(),
    });
    return schema.validate(obj);
}



module.exports = {
    User,
    validateCreateUser,
    validateUpdateUser,
    validateLoginUser,
};
