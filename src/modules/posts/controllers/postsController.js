import postsService from "../services/postsService.js";

const postsController = {
	getPosts: async (req, res) => {
		try {
			const posts = await postsService.getPosts();
			res.json(posts);
		} catch (error) {
			console.error(error);
			res.status(500).json({ error: "Internal server error" });
		}
	},
	createPost: async (req, res) => {
		try {
			const data = req.body;
			const reg = await postsService.createPost(data);
			res.json(reg);
		} catch (error) {
			console.log(error);
			res.status(500).json({ error: "Internal server error" });
		}
	},
	deletePost: (req, res) => {
		try {
			const id = req.params.id;
			const result = postsService.deletePost(id);
			res.json(result);
		} catch (error) {
			console.log(error);
			res.status(500).json({ error: "Internal server error" });
		}
	},
};

export default postsController;
