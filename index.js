import express from "express";
import env from "dotenv";
env.config();
import dbConnect from "./src/configs/db.js";
import userRouter from "./src/routers/user.router.js";
import PostRouter from "./src/routers/post.router.js";

const PORT = process.env.PORT;

const app = express();
app.use(express.json());

dbConnect();
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.use("/users", userRouter);
app.use("/posts", PostRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
