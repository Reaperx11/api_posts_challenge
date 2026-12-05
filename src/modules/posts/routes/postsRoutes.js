
import { Router } from "express";

//MODULES
import postsController from "../controllers/postsController.js";
import postsValidator from "../validators/postsValidator.js";

//MIDDLEWARES
import validate from "#middlewares/validate.js";
import normalize from "#middlewares/normalize.js";


const postRouter = Router();

postRouter.get("/", postsController.getPosts);

postRouter.post("/", validate(postsValidator.validateCreate), normalize, postsController.createPost);

postRouter.delete("/:id", postsController.deletePost);

export default postRouter;
