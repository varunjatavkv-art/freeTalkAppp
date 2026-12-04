import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { User } from "../../models/user.js";
import jwt from "jsonwebtoken";

const router = Router();

router.post(
  "/signup",
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      const error = new Error("User already exists") as CustomError;
      error.status = 400;
      next(error);
    }

    try {
      const newUser = await new User({ email, password });
      newUser.save();
      req.session = {
        jwt: jwt.sign(
          { email, userId: existingUser?._id },
          process.env.JWT_KEY!,
          {
            expiresIn: "10h",
          },
        ),
      };
      res.status(201).json({ message: "New user is created successfully" });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
);

export { router as signupRouter };
