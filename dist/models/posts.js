import { model, Schema } from "mongoose";
const postSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    comments: [
        {
            type: Schema.ObjectId,
            ref: "Comment",
        },
    ],
});
const Post = model("Post", postSchema);
export default Post;
//# sourceMappingURL=posts.js.map