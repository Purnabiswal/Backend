const { createServer } = require("node:http");
const blog = require("./routes/blog")

const hostname = "127.0.0.1";
const port = 3000;

const express=require("express")
const app=express()


app.use("/blog", blog)



const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hello World");
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
