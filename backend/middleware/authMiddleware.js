import jwt from "jsonwebtoken";
import User from "../models/User.js";
import expressAsyncHandler from "express-async-handler";

const protect = expressAsyncHandler(async (req, res, next) => {
    const token = req.headers.authorization;

    if (token && token.startsWith("Bearer")) {
        try {
            const decoded = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id);
            next();
        } catch(error) {
            console.error(error.message);
            res.status(401);
            throw new Error(error.message);
        }
    } else {
        res.status(401);
        throw new Error("Unauthorized, No Token Found!");
    }

});

const isAdmin = (req, res, next) => {
    if(req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(401);
        throw new Error("Not authorized as an admin!");
    }
};

export {
    protect,
    isAdmin
}