import express from 'express';
import authRoutes from './src/routes/auth.routes.js';
import userRoutes from './src/routes/user.routes.js';
import atcRoutes from './src/routes/tc.routes.js';
import tpRoutes from "./src/routes/tp.routes.js";

import { errorHandler } from './src/middlewares/errorHandler.js';
import cors from "cors";

const app = express();
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CMS AB Backend is running successfully 🚀",
        timestamp: new Date().toISOString()
    });
});

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}))


app.use((req, res, next) => {
  if (req.headers['content-type']?.includes('multipart/form-data')) {
    return next();
  }
  express.json()(req, res, next);
});

app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/tc",atcRoutes);
app.use("/api/tp", tpRoutes);

app.use(errorHandler);

export default app;