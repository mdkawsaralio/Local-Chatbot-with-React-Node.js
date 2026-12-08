import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PORT } from "./config.js";
import router from "./router/chatbot.router.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", router);

app.listen(PORT, () => {
    console.log(`App is listening on port: ${PORT}`);
});