// opgave
// https://race.notion.site/Hello-HTTP-Module-e3d690d655c14cfeb6ac3ab2cb603b5c
import http from "node:http";
import { users } from "./users.js";
import { posts } from "./posts.js";

const app = http.createServer((request, response) => {
  if (request.url === "/" && request.method === "GET") {
    response.statusCode = 200;
    response.setHeader("content-type", "text/plain");
    response.end("Working with HTTP Module and routing");
  } else if (request.url === "/users" && request.method === "GET") {
    response.statusCode = 200;
    response.setHeader("Content-type", "application/json");
    response.end(JSON.stringify(users));
  } else if (request.url === "/posts" && request.method === "GET") {
    response.statusCode = 200;
    response.setHeader("Content-type", "application/json");
    response.end(JSON.stringify(posts));
  } else {
    response.end("status 404");
  }
});

const port = 3000;

app.listen(port, () => {
  console.log(`Serveren kører på http://localhost:${port}`);
});
