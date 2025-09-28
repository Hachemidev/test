const mongoose = require("mongoose");
const Joi = require("joi");

const AuthorsSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            minLength: 3,
            maxLength: 200,
            trim: true,
        },
        lastName: {
            type: String,
            required: true,
            minLength: 3,
            maxLength: 200,
            trim: true,
        },
        nationality: {
            type: String,
            required: true,
            minLength: 2,
            maxLength: 100,
            trim: true,
        },
        image: {
            type: String,
            default: "default-avatar.png",
        },
    },
    { timestamps: true }
);

const Author = mongoose.model("Author", AuthorsSchema);

// Validate create book
function validateCreateAuthor(obj) {
    const schema = Joi.object({
        firstName: Joi.string().trim().min(3).max(200).required(),
        lastName: Joi.string().trim().min(3).max(200).required(),
        nationality: Joi.string().trim().min(2).max(100).required(),
        image: Joi.string(),
    });

    return schema.validate(obj);
}

// Validate Update book
function validateUpdateAuthor(obj) {
    const schema = Joi.object({
        firstName: Joi.string().trim().min(3).max(200),
        lastName: Joi.string().trim().min(3).max(200),
        nationality: Joi.string().trim().min(2).max(100),
        image: Joi.string(),
    });

    return schema.validate(obj);
}

module.exports = {
    Author,
    validateCreateAuthor,
    validateUpdateAuthor,
};
