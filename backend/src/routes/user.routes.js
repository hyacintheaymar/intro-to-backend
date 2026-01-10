/*import { Router } from "express";  
import { registerUser } from "../controllers/user.controllers.js"; 
const router = Router();

router.route("/register", registerUser);

export default router;

import express from "express";
const router = express.Router();

router.post("/register", (req, res) => {
  res.json({
    message: "User registered successfully",
    data: req.body
  });
});

export default router;*/


import express from "express";
import { registerUser,logoutUser, loginUser } from "../controllers/user.controllers.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

export default router;
