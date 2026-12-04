import { Schema } from "mongoose";
declare const User: import("mongoose").Model<{
    email: string;
    password: string;
    posts: import("mongoose").Types.ObjectId[];
}, {}, {}, {
    id: string;
}, import("mongoose").Document<unknown, {}, {
    email: string;
    password: string;
    posts: import("mongoose").Types.ObjectId[];
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    email: string;
    password: string;
    posts: import("mongoose").Types.ObjectId[];
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
    email: string;
    password: string;
    posts: import("mongoose").Types.ObjectId[];
}, import("mongoose").Document<unknown, {}, {
    email: string;
    password: string;
    posts: import("mongoose").Types.ObjectId[];
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    email: string;
    password: string;
    posts: import("mongoose").Types.ObjectId[];
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    email: string;
    password: string;
    posts: import("mongoose").Types.ObjectId[];
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>, {
    email: string;
    password: string;
    posts: import("mongoose").Types.ObjectId[];
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export { User };
//# sourceMappingURL=user.d.ts.map