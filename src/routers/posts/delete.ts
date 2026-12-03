import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import Post from "../../models/posts.js";

const router = Router();

router.delete(
  "/api/post/delete/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    if (!id) {
      const error = new Error("Post id is required") as CustomError;
      error.status = 400;
      next(error);
    }
    try {
      const deletedPost = await Post.findOneAndDelete({ _id: id });
      if (!deletedPost) {
        const error = new Error("Post not found to delete") as CustomError;
        error.status = 400;
        next(error);
      }
      res
        .status(200)
        .json({ message: "Post is deleted successfully!", deletedPost });
    } catch (err) {
      next(new Error("Somthing went wrong with delete pos request"));
    }
  },
);

export { router as deletePostRouter };
