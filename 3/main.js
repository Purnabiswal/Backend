const fs=require("fs")

// console.log(fs);

console.log("Starting....");



// fs.writeFileSync("sam.txt", "Sam is good")

fs.writeFile("sam2.txt", "Sam is good",()=>{
    console.log("done");
    fs.readFile("sam2.txt",(error, data)=>{
        console.log(error, data.toString());
        
    })   
})








console.log("Ending....");



