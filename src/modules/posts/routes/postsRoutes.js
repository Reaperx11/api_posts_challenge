
import { Router } from "express";

//MODULES
import postsController from "../controllers/postsController.js";
import postsValidator from "../validators/postsValidator.js";

//MIDDLEWARES
import validate from "#middlewares/validate.js";
import normalize from "#middlewares/normalize.js";


const postsRouter = Router();

postsRouter.get("/", postsController.getPosts);

postsRouter.post("/", validate(postsValidator.validateCreate), normalize, postsController.createPost);

postsRouter.delete("/:id", postsController.deletePost);

export default postsRouter;
