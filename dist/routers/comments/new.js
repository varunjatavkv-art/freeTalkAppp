import { Router, } from "express";
import Comment from "../../models/comments.js";
import Post from "../../models/posts.js";
const router = Router();
router.post("/api/comment/new/:postId", async (req, res, next) => {
    const { userName, content } = req.body;
    const { postId } = req.params;
    try {
        if (!content) {
            const error = new Error("Content is required");
            error.status = 400;
            return next(error);
        }
        const newComment = new Comment({
            userName: userName ? userName : "anonymous",
            content,
        });
        await newComment.save();
        const updatedPost = await Post.findOneAndUpdate({ _id: postId }, { $push: { comments: newComment } }, { returnDocument: "after" });
        res.status(201).json({ message: "New Comment is created!", updatedPost });
    }
    catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    }
});
export { router as newCommentRouter };
//# sourceMappingURL=new.js.map