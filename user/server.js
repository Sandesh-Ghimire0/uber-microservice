import { app } from "./app.js";
import http from "http";

const server = http.createServer(app);

server.listen(3001, () => {
  console.log("User service is running on port 3001");
});
