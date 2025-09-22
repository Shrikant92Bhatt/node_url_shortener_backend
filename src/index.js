import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import signupRouter from "./routes/signup.route.js";
import { authMiddleware } from "./middleware/auth.middleware.js";
import urlRouter from "./routes/url.route.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT ?? 8000;  

app.use(cors());
app.use(express.json());
app.use(authMiddleware);

// Public routes (no authentication required)
app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/user", signupRouter);
app.use("/", urlRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

