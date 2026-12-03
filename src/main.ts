import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { config } from "dotenv";
import { dbConnect } from "./db/database.js";
config();
const app = express();
app.use(express.json());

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
app.use(express.urlencoded({ extended: true }));
const port = 3000;

if (!process.env.MONGO_URI) {
  throw new Error("Mongo Uri is not defined !");
} else {
  dbConnect(process.env.MONGO_URI);
}

app.listen(3000, () => {
  console.log(`Server is up and running on port: ${port}`);
});
