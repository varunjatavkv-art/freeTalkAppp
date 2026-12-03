import express from "express";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = 3000;
app.listen(3000, () => {
    console.log(`Server is up and running on port: ${port}`);
});
//# sourceMappingURL=main.js.map