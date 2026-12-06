import { getConnection } from "#db/connection.js";

const postsRepository = {
	getPosts: async () => {
		const db = getConnection();
		const query = "SELECT * FROM posts ORDER BY id DESC";
		const result = await db.query(query);
		return result.rows;
	},
	createPost: async (data) => {
		const db = getConnection();

		const result = await db.query(
			`INSERT INTO posts (title, description)
			 VALUES ($1, $2)
			 RETURNING *`,
			[data.title, data.description],
		);

		return result.rows.length > 0 ? result.rows[0] : result;
	},
	deletePost: async (id) => {
		const db = getConnection();

		const result = await db.query(
			"DELETE FROM posts WHERE id = $1 RETURNING *",
			[id],
		);
		console.log(result);
		return result.rows[0] || null;
	},
};

export default postsRepository;
