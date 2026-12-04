import { Router, } from "express";
import Post from "../../models/posts.js";
const router = Router();
router.get("/api/post/show", async (req, res, next) => {
    const { id } = req.body || {};
    if (!id) {
        const allPost = await Post.find();
        return res.status(200).json({ allPost });
    }
    try {
        const post = await Post.findOne({ _id: id }).populate("comments");
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        return res.status(200).json({ post });
    }
    catch (err) {
        next(new Error("Something went wrong with show post request"));
    }
});
export { router as showPostRouter };
//# sourceMappingURL=show.js.map