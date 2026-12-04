import { model, Schema } from "mongoose";
const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    posts: [{ type: Schema.Types.ObjectId, ref: "Post" }],
});
userSchema.pre("save", async (done) => { });
const User = model("User", userSchema);
export { User };
//# sourceMappingURL=user.js.map