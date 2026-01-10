/*import express from "express";

const app = express(); // crate an express app

import userRoutes from "./routes/user.routes.js";
//import postRoutes from "./routes/post.routes.js";

app.use(express.json()); // middleware to parse JSON request bodies


app.use("/api/users", userRoutes); // mount user routes at /api/users
//app.use("/api/posts", postRoutes); // mount post routes at /api/posts

// example route: http://localhost:8000/api/users/register

export default app;*/

import express from "express";
import userRoutes from "./src/routes/user.routes.js";

const app = express();

// middlewares
app.use(express.json());

// routes
app.use("/api/users", userRoutes);

// test route (très utile)
app.get("/", (req, res) => {
  res.send("API is running");
});

export default app;

