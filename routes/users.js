const router = require("express").Router();
const asyncHandler = require("express-async-handler");
const { User, validateUpdateUser } = require("../models/User");
const bcrypt = require("bcryptjs");
const {
    verifyTokenAndAuthorization,
    verifyTokenAndAAdmin,
} = require("../middelwares/verifyToken");

/**
 *  @desc   Update User
 *  @route  /api/users/:id
 *  @method PUT
 *  @acce   private
 */

router.put(
    "/:id",
    verifyTokenAndAuthorization,
    asyncHandler(async (req, res) => {
        const { error } = validateUpdateUser(req.body);

        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }

        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            req.body.password = await bcrypt.hash(req.body.password, salt);
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            {
                $set: {
                    email: req.body.email,
                    username: req.body.username,
                    password: req.body.password,
                },
            },
            {
                new: true,
            }
        );

        res.status(200).json(updatedUser);
    })
);

/**
 *  @desc   Get all Users
 *  @route  /api/users
 *  @method GET
 *  @acce   private (only admin)
 */

router.get(
    "/",
    verifyTokenAndAAdmin,
    asyncHandler(async (req, res) => {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    })
);

/**
 *  @desc   Get User by Id
 *  @route  /api/users/:id
 *  @method GET
 *  @acce   private (only admin && user himSelf)
 */

router.get(
    "/:id",
    verifyTokenAndAuthorization,
    asyncHandler(async (req, res) => {
        const user = await User.findById(req.params.id).select("-password");
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: "User not found !!" });
        }
    })
);

/**
 *  @desc   Delete user by id
 *  @route  /api/users/:id
 *  @method DELETE
 *  @acce   private (only admin && user himSelf)
 */

router.delete(
    "/:id",
    verifyTokenAndAuthorization,
    asyncHandler(async (req, res) => {
        const user = await User.findById(req.params.id).select("-password");
        if (user) {
            await User.findByIdAndDelete(req.params.id);
            res.status(200).json({message : "User has been deleted with success"});
        } else {
            res.status(404).json({ message: "User not found !!" });
        }
    })
);

module.exports = router;
