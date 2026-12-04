import { Router, } from "express";
import { User } from "../../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const router = Router();
router.post("/login", async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email: email });
        if (!user) {
            const error = new Error("User does not exists");
            error.status = 404;
            next(error);
        }
        const correctPassword = bcrypt.compare(user?.password, password);
        if (!correctPassword) {
            const error = new Error("Incorrect Password");
            error.status = 400;
            next(error);
        }
        const token = jwt.sign({ id: user?._id, email: user?.email }, "ashdgdhjadjdkjahdsaddsa", {
            expiresIn: "1h",
        });
        res.cookie(token, {});
    }
    catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
});
export { router as LoginRouter };
//# sourceMappingURL=login.js.map