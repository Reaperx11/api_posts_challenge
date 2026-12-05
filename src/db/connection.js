let database;

const dbConnections = {
	postgresql: () => import("#db/postgresql/postgresql.js"),
};

export const startConnection = async () => {
	try {
		const use = process.env.USE_DB?.toLowerCase();

		const dbModule = await dbConnections[use];

		if (!dbModule) throw new Error(`DB MODULE NOT FOUND: ${use} `);

		const dbConnection = await dbModule();
		await dbConnection.connect();
		database = dbConnection.default;
        
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const getConnection = () => {
	if (!database) throw new Error("Database connection not found");

	return database;
};
