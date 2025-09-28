const express = require("express");
const asyncHandler = require("express-async-handler");
const router = express.Router();
const { verifyTokenAndAAdmin } = require("../middelwares/verifyToken");
const {
    Book,
    validateCreateBook,
    validateUpdateBook,
} = require("../models/Book");

/**
 * @desc   Get All Books
 * @route  /api/books
 * @method GET
 * @access public
 */

router.get(
    "/",
    asyncHandler(async (req, res) => {
        const books = await Book.find().populate("author","_id firstName lastName");
        res.json(books);
    })
);

/**
 * @desc   Get Book by id
 * @route  /api/books/:id
 * @method GET
 * @access public
 */

router.get(
    "/:id",
    asyncHandler(async (req, res) => {
        const book = await Book.findById(req.params.id).populate("author");
        if (book) {
            res.status(200).json(book);
        } else {
            res.status(404).json({ message: "book not found" });
        }
    })
);

/**
 * @desc   Create new book
 * @route  /api/books
 * @method POST
 * @access private (only Admin)
 */

router.post(
    "/",
    verifyTokenAndAAdmin,
    asyncHandler(async (req, res) => {
        const { error } = validateCreateBook(req.body);

        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }

        const book = new Book({
            title: req.body.title,
            author: req.body.author,
            description: req.body.description,
            price: req.body.price,
            cover: req.body.cover,
        });

        const result = await book.save();
        res.status(201).json(result); // 201 - Created successfully
    })
);

/**
 * @desc   Update Book By id
 * @route  /api/books/:id
 * @method PUT
 * @access private (only Admin)
 */

router.put(
    "/:id",
    verifyTokenAndAAdmin,
    asyncHandler(async (req, res) => {
        const { error } = validateUpdateBook(req.body);

        if (error) {
            return res.status(404).json({ message: error.details[0].message });
        }

        const book = await Book.findById(req.params.id);

        if (book) {
            const updtedBook = await Book.findByIdAndUpdate(
                req.params.id,
                {
                    $set: {
                        title: req.body.title,
                        author: req.body.author,
                        description: req.body.description,
                        price: req.body.price,
                        cover: req.body.cover,
                    },
                },
                { new: true }
            );

            res.status(200).json(updtedBook);
        } else {
            res.status(400).json({ message: "book not found !!" });
        }
    })
);

/**
 * @desc   Delete Book By id
 * @route  /api/books/:id
 * @method DELET
 * @access private (only Admin)
 */

router.delete("/:id",verifyTokenAndAAdmin, asyncHandler(async(req, res) => {
    const book = await Book.findById(req.params.id)

    if (book) {
        await Book.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: "book has been deleted with success" });
    } else {
        res.status(404).json({ message: "book not found !!" });
    }
}));

module.exports = router;
