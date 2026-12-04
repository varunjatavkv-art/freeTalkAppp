import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import Post from "../../models/posts.js";
import Comment from "../../models/comments.js";

const router = Router();

router.delete(
  "/api/comment/:commentId/delete/:postId",
  async (req: Request, res: Response, next: NextFunction) => {
    const { commentId, postId } = req.params;

    if (!commentId || !postId) {
      const error = new Error(
        "Post id  and Comment id is required",
      ) as CustomError;
      error.status = 400;
      next(error);
    }
    try {
      const deleteComment = await Comment.findOneAndDelete({ _id: commentId });
      if (!deleteComment) {
        const error = new Error("Comment not found to delete") as CustomError;
        error.status = 400;
        next(error);
      }

      await Post.findOneAndUpdate(
        { _id: postId },
        { $pull: { comments: commentId } },
      );
      res.status(200).json({ message: "Comment is deleted successfully!" });
    } catch (err) {
      next(new Error("Somthing went wrong with delete pos request"));
    }
  },
);

export { router as deleteCommentRouter };
