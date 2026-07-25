import axios from "https://cdn.jsdelivr.net/npm/axios@1.7.7/dist/esm/axios.min.js";


document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("emailInput").value;
  const password = document.getElementById("passInput").value;
  const response = await axios.post("http://127.0.0.1:3000/user", {email, password});

  if(response){
    console.log("Success");
    
  }else{
    console.log("Failure");
    
  }
});