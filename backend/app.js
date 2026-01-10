/*import express from "express";

const app = express(); // crate an express app

import userRoutes from "./routes/user.routes.js";
//import postRoutes from "./routes/post.routes.js";

app.use(express.json()); // middleware to parse JSON request bodies


app.use("/api/users", userRoutes); // mount user routes at /api/users
//app.use("/api/posts", postRoutes); // mount post routes at /api/posts

// example route: http://localhost:8000/api/users/register

export default app;

import express from "express";

const app = express();

// middlewares
app.use(express.json());

import userRouter from "./src/routes/user.routes.js";
import postRouter from "./src/routes/post.route.js";


// routes
app.use("/api/users", userRouter);
app.use("/api/posts", postRouter);

// test route (très utile)
app.get("/", (req, res) => {
  res.send("API is running");
});

export default app;*/

import express from "express";
import userRoutes from "./src/routes/user.routes.js";
import postRoutes from "./src/routes/post.route.js"; // Vérifie que c'est décommenté

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes); // Vérifie que c'est décommenté

export default app;

