import { Schema } from "mongoose";
declare const Post: import("mongoose").Model<{
    title: string;
    content: string;
    comments: import("mongoose").Types.ObjectId[];
}, {}, {}, {
    id: string;
}, import("mongoose").Document<unknown, {}, {
    title: string;
    content: string;
    comments: import("mongoose").Types.ObjectId[];
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    title: string;
    content: string;
    comments: import("mongoose").Types.ObjectId[];
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
    title: string;
    content: string;
    comments: import("mongoose").Types.ObjectId[];
}, import("mongoose").Document<unknown, {}, {
    title: string;
    content: string;
    comments: import("mongoose").Types.ObjectId[];
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    title: string;
    content: string;
    comments: import("mongoose").Types.ObjectId[];
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    title: string;
    content: string;
    comments: import("mongoose").Types.ObjectId[];
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>, {
    title: string;
    content: string;
    comments: import("mongoose").Types.ObjectId[];
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export default Post;
//# sourceMappingURL=posts.d.ts.map