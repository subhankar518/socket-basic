import express from "express";
import http from "http";
import dotenv from "dotenv";
import path from "path";
import { Server } from "socket.io";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// this means all the http request handled by express or app
// socket io will handle all the socket thing

app.use(express.static(path.resolve("./public")));

io.on("connection", (socket) => {
  socket.on("user-message", (message) => {
    io.emit("message", message);
  });
});

const port = process.env.PORT || 8000;

app.get("/", (req, res) => {
  return res.sendFile("/public/index.html");
});

server.listen(port, () => console.log(`App is runing on ${port}`));
