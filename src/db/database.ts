import mongoose from "mongoose";

export const dbConnect = async (mongo_uri: string) => {
  try {
    await mongoose.connect(mongo_uri);
    console.log("Database connected successfully !!");
  } catch (error) {
    throw new Error("Unable to connect to database !!");
  }
};
