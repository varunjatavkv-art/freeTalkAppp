import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import Post from "../../models/posts.js";

const router = Router();

router.post(
  "/api/post/update/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { title, content } = req.body;
    console.log(id, title, content);

    if (!id) {
      const error = new Error("post id is required") as CustomError;
      error.status = 400;
      next(error);
    }

    try {
      const updatedPost = await Post.findOneAndUpdate(
        { _id: id },
        {
          $set: { title, content },
        },
        { new: true },
      );

      res
        .status(200)
        .json({ message: "Post is updated successfully!!", updatedPost });
    } catch (err) {
      const error = new Error("post cannot be updated") as CustomError;
      error.status = 400;
      next(error);
    }
  },
);

export { router as updatePostRouter };
