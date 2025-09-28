const { required } = require("joi");
const mongoose = require("mongoose");
const Joi = require("joi");

const BookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 250,
        },
        author: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "Author",
        },
        description: {
            type: String,
            required: true,
            minlength : 5,
            trim:true,
        },
        price:{
            type : Number,
            min:0,
            required:true
        },
        cover: {
            type:String,
            required:true,
            enum: ["soft cover", "hard cover"],
        },
    },
    { timestamps: true }
);

// create Book Modele

const Book = mongoose.model("Book",BookSchema);

// Validate create book
function validateCreateBook(obj) {
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(250).required(),
        author: Joi.string().required(),
        description: Joi.string().trim().min(3).required(),
        price: Joi.number().min(0),
        cover: Joi.string().valid("soft cover","hard cover").required(),
    });

    return schema.validate(obj);
}

// Validate Update book
function validateUpdateBook(obj) {
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(250),
        author: Joi.string(),
        description: Joi.string().trim().min(3),
        price: Joi.number().min(0),
        cover: Joi.string().valid("soft cover","hard cover"),
    });

    return schema.validate(obj);
}

module.exports={
    Book,
    validateCreateBook,
    validateUpdateBook
}
