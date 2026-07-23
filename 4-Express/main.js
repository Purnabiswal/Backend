const express = require("express");
const cors = require("cors")
const app = express();
const port = 3000;


const users=[
    {email:"abc@gmail.com", password: "123"}
]

app.use(express.json())
app.use(cors())

app.get("/", (req, res) => {
  res.send("Hello World!");
});



app.post("/user", (req, res)=>{
    console.log("Hello");
    console.log(req.body);
    
    const {email, password} =req.body;
    const user=users.push({email, password})
    res.json(user);
})


app.get("/about", (req, res) => {
  res.send("Hello about!");
});

app.get("/contact", (req, res) => {
  res.send("Hello Contact me!");
});

app.get("/blog", (req, res) => {
  res.send("Hello blog!");
});




app.get("/blog/:slug/:second",(req, res)=>{
    const slug=req.params.slug

    console.log(req.params);
    console.log(req.query);
    
    res.send(`Hello from ${slug} and ${req.params.second}`)
})














app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


app.use((req, res)=>{
    res.json({"error":"404 Not Found"})
})



