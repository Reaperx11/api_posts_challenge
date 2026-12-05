import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
	connectionString: process.env.DB_URL,
	ssl: {
		rejectUnauthorized: false,
	},
});

pool.on("error", (error) => {
	console.error("POSTGRESQL POOL ERROR", error);
});

export const connect = async () => {
	await pool.query("SELECT 1");

	console.log("*** POSTGRESQL CONNECTED ***");
};

export default pool;
