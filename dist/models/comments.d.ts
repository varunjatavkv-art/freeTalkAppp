import { Schema } from "mongoose";
declare const Comment: import("mongoose").Model<{
    userName?: string | null;
    content: string;
}, {}, {}, {
    id: string;
}, import("mongoose").Document<unknown, {}, {
    userName?: string | null;
    content: string;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userName?: string | null;
    content: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
    userName?: string | null;
    content: string;
}, import("mongoose").Document<unknown, {}, {
    userName?: string | null;
    content: string;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userName?: string | null;
    content: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    userName?: string | null;
    content: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>, {
    userName?: string | null;
    content: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export default Comment;
//# sourceMappingURL=comments.d.ts.map