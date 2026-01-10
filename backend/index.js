import dotenv from "dotenv";
import connectToDatabase from "./src/config/database.js";
import app from "./app.js";

dotenv.config({
    path: './.env'
});

const startServer = async () => {
    try {
        await connectToDatabase();

        app.on("error", (error) => {
            console.log("Server error:", error);
            throw error;
        });

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port ${process.env.PORT || 8000}`);
        });
    } catch (error) {
        console.log("Failed to start server", error);
        process.exit(1);
    }
};

startServer();