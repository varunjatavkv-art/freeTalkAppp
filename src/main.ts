import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { config } from "dotenv";
import { dbConnect } from "./db/database.js";
import {
  newPostRouter,
  deletePostRouter,
  updatePostRouter,
  showPostRouter,
  newCommentRouter,
  deleteCommentRouter,
} from "./routers/index.js";
import cors from "cors";

config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "*",
    optionsSuccessStatus: 200,
  }),
);

app.use(newPostRouter);
app.use(deletePostRouter);
app.use(showPostRouter);
app.use(updatePostRouter);
app.use(newCommentRouter);
app.use(deleteCommentRouter);

app.all("/{*path}", (req: Request, res: Response, next: NextFunction) => {
  const error = new Error("not found") as CustomError;
  error.status = 404;
  next(error);
});

declare global {
  interface CustomError extends Error {
    status?: number;
  }
}

app.use(
  (error: CustomError, req: Request, res: Response, next: NextFunction) => {
    if (error.status) {
      return res.status(error.status).json({ message: error.message });
    }

    res.status(500).json({ message: "Something went wrong!" });
  },
);

const port = process.env.PORT;

if (!process.env.MONGO_URI) {
  throw new Error("Mongo Uri is not defined !");
} else {
  dbConnect(process.env.MONGO_URI);
}

app.listen(port, () => {
  console.log(`Server is up and running on port: ${port}`);
});
