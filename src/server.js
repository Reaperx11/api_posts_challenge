import app from "./app.js";
import { startConnection } from "./db/connection.js";

(async function _() {
	try {
		await startConnection();
		const port = process.env.PORT || 5000;

		app.listen(port, () => console.log("*** API STARTED *** PORT: ", port));
	} catch (error) {
		console.log(error);
		res.status(500).json({ error: "Internal server error" });
	}
})();
