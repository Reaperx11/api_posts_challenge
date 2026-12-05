import express from "express";
import cors from "cors";

//IMPORT ROUTES
import postRouter from "./modules/posts/routes/postsRoutes.js";

const app = express();

//CONFIG
app.use(express.json());
app.use(cors());

//USE ROUTES
app.use("/api/v1/posts", postRouter);

export default app;
