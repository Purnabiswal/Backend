//COMMON JS
// const { createServer } = require("node:http");
// const fs=require("fs")

//ES Module
// import http from "http";

//COMMON JS
// const hostname = "127.0.0.1";
// const port = 3000;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader("Content-Type", "text/html");
//   res.end("</h1>Hello World </h1>");
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });


//ES Module


// import {a,b,c} from "./mymodule.js"   

// console.log(a);

// import ob from "./mymodule.js"

// console.log(ob);



//COMMON JS
const a=require("./mymodule2.js")

console.log(a);
