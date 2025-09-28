const express = require("express");
const asyncHandler = require("express-async-handler");
const router = express.Router();
const {
    Author,
    validateCreateAuthor,
    validateUpdateAuthor,
} = require("../models/Author");
const { verifyTokenAndAAdmin } = require("../middelwares/verifyToken");

/**
 * @desc   Get All Authors
 * @route  /api/authors
 * @method GET
 * @access public
 */

router.get(
    "/",
    asyncHandler(async (req, res) => {
        const authorsList = await Author.find();
        res.json(authorsList);
    })
);

/**
 * @desc   Get authors by id
 * @route  /api/authors/:id
 * @method GET
 * @access public
 */

router.get(
    "/:id",
    asyncHandler(async (req, res) => {
        const author = await Author.findById(req.params.id);
        if (author) {
            res.status(200).json(author);
        } else {
            res.status(404).json({ message: "Author not found" });
        }
    })
);

/**
 * @desc   Create new author
 * @route  /api/authors
 * @method POST
 * @access private (only Admin)
 */

router.post(
    "/",
    verifyTokenAndAAdmin,
    asyncHandler(async (req, res) => {
        const { error } = validateCreateAuthor(req.body);

        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }

        const author = new Author({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            nationality: req.body.nationality,
            image: req.body.image,
        });

        const result = await author.save();
        res.status(201).json(result); // 201 - Created successfully
    })
);

/**
 * @desc   Update author By id
 * @route  /api/authors/:id
 * @method PUT
 * @access private (only Admin)
 */

router.put(
    "/:id",
    verifyTokenAndAAdmin,
    asyncHandler(async (req, res) => {
        const { error } = validateUpdateAuthor(req.body);

        if (error) {
            return res.status(404).json({ message: error.details[0].message });
        }

        const author = await Author.findByIdAndUpdate(
            req.params.id,
            {
                $set: {
                    firstName: req.body.firstName,
                    lastName: req.body.lastName,
                    nationality: req.body.nationality,
                    image: req.body.image,
                },
            },
            { new: true }
        );

        res.status(200).json(author);
    })
);

/**
 * @desc   Delete author By id
 * @route  /api/authors/:id
 * @method DELET
 * @access private (only Admin)
 */

router.delete(
    "/:id",
    verifyTokenAndAAdmin,
    asyncHandler(async (req, res) => {
        const author = await Author.findById(req.params.id);

        if (author) {
            await Author.findByIdAndDelete(req.params.id);
            res.status(200).json({
                message: "author has been deleted with success",
            });
        } else {
            res.status(404).json({ message: "author not found !!" });
        }
    })
);

module.exports = router;
