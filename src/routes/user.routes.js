import express from "express";
// import router from "express";

const router = express.Router();

import auth from "../middlewares/auth.js";
import { getMe } from "../controllers/user.controller.js";


router.get("/me", auth, getMe);

export default router;


// **How to test it in Postman**

// Register a user:
// ```
// POST http://localhost:5000/api/auth/register
// Body: { "name": "Aryan", "email": "aryan@gmail.com", "password": "123456" }
// ```

// Login to get a token:
// ```
// POST http://localhost:5000/api/auth/login
// Body: { "email": "aryan@gmail.com", "password": "123456" }
// ```

// Use the token to see your name:
// ```
// GET http://localhost:5000/api/users/me
// Header: Authorization: Bearer <your_token_here>