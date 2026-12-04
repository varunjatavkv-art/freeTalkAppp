import { model, Schema } from "mongoose";
const commentSchema = new Schema({
    userName: {
        type: String,
    },
    content: {
        type: String,
        required: true,
    },
});
const Comment = model("Comment", commentSchema);
export default Comment;
//# sourceMappingURL=comments.js.map