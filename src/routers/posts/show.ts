import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import Post from "../../models/posts.js";

const router = Router();

router.post(
  "/api/post/show",
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.body;

    if (!id) {
      const allPost = await Post.find();
      return res.status(200).json({ allPost });
    }
    try {
      const post = await Post.findOne({ _id: id }).populate("comments");

      return res.status(200).json({ post });
    } catch (err) {
      next(new Error("Somthing went wrong with delete pos request"));
    }
  },
);

export { router as showPostRouter };
