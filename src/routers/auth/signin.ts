import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { User } from "../../models/user.js";
import { authenticationService } from "../../../common/index.js";
import jwt from "jsonwebtoken";
const router = Router();

router.post(
  "/signin",
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ email: email });
      // if (!user) {
      //   const error = new Error("Wrong Credentials") as CustomError;
      //   error.status = 404;
      //   next(error);
      // }

      if (!user || !user.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      const isEqual = await authenticationService.pwdCompare(
        user?.password,
        password,
      );
      if (!isEqual) {
        const error = new Error("Wrong Credentials") as CustomError;
        error.status = 404;
        next(error);
      }

      const token = jwt.sign(
        { email, userId: user?._id },
        process.env.JWT_KEY!,
        { expiresIn: "10h" },
      );

      req.session = { jwt: token };
      res.status(200).end(user);
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
);
export { router as signinRouter };
