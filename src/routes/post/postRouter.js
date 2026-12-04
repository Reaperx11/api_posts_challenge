import { Router } from "express";

const postRouter = Router();

postRouter.get("/", (req, res) => {
	res.json({ message: "get" });
});

postRouter.post("/", (req, res) => {
	res.json({ message: "post" });
});

postRouter.put("/:id", (req, res) => {
	res.json({ message: "post" });
});

postRouter.delete("/:id", (req, res) => {
	res.json({ message: "post" });
});
export default postRouter;
