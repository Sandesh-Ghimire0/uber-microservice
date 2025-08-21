import { app } from "./app.js";
import http from "http";

const server = http.createServer(app);

server.listen(3002, () => {
  console.log("Captain service is running on port 3002");
});
