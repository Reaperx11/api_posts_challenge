const postsValidator = {
	validateCreate: (req) => {
		const errors = [];
		const { title, description } = req.body;

		if (!title) errors.push("title is required");

		if (!description) errors.push("description is required");

		return errors;
	},
};


export default postsValidator;