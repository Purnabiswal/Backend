let btn=document.getElementById("btn")

btn.addEventListener("click", ()=>{
    Array.from(document.getElementsByClassName("box")).forEach(e=>{
        e.innerHTML="Hello"
    })
})