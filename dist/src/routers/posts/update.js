import { Router, } from "express";
import Post from "../../models/posts.js";
const router = Router();
router.post("/api/post/update/:id", async (req, res, next) => {
    const { id } = req.params;
    const { title, content } = req.body;
    console.log(id, title, content);
    if (!id) {
        const error = new Error("post id is required");
        error.status = 400;
        next(error);
    }
    try {
        const updatedPost = await Post.findOneAndUpdate({ _id: id }, {
            $set: { title, content },
        }, { new: true });
        res
            .status(200)
            .json({ message: "Post is updated successfully!!", updatedPost });
    }
    catch (err) {
        const error = new Error("post cannot be updated");
        error.status = 400;
        next(error);
    }
});
export { router as updatePostRouter };
//# sourceMappingURL=update.js.map