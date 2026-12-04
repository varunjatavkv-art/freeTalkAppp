import { Router, } from "express";
import Post from "../../models/posts.js";
const router = Router();
router.post("/api/post/new", async (req, res, next) => {
    const { title, content } = req.body;
    try {
        if (!title || !content) {
            const error = new Error("Title and Content are required");
            error.status = 400;
            return next(error);
        }
        const newPost = new Post({
            title,
            content,
        });
        newPost.save();
        res.status(201).json({ message: "New Post is created!", newPost });
    }
    catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
});
export { router as newPostRouter };
//# sourceMappingURL=new.js.map