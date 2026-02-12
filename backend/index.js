import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./src/config/db.js";

import authRoutes from "./src/routes/auth-routes.js";
import errorMiddleware from "./src/middlewares/error-middleware.js";
import contactsRoutes from "./src/routes/contact-routes.js";
import messageRoutes from "./src/routes/messages-route.js";
import channelRoutes from "./src/routes/channel-routes.js";
import uploadRoutes from "./src/routes/upload-routes.js";
import setupSocket from "./socket.js";

dotenv.config();
connectDB(); // ✅ call only once here

const app = express();
const port = process.env.PORT || 2001;

app.use(
  cors({
    origin: [process.env.ORIGIN],
    methods: ["GET", "PUT", "PATCH", "POST", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactsRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/channel", channelRoutes);
app.use("/api/upload", uploadRoutes);
app.use(errorMiddleware);

app.get("/", (req, res) => {
  res.send("API is running...");
});

const server = app.listen(port, () => {
  console.log("Server is running on port " + port);
});

setupSocket(server);
