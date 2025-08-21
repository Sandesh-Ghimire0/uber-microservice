import { app } from "./app.js";
import http from "http";

const server = http.createServer(app);

server.listen(3003, () => {
  console.log("Ride service is running on port 3003");
});