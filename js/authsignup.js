import { Authorize } from "./Authorize.js";



const authObj = new Authorize();

document.querySelector("#signupform").addEventListener("submit",(e)=>{


       e.preventDefault();


       const fullname = e.target.fullname.value.trim();
       const email= e.target.email.value.trim();
       const password = e.target.password.value.trim();


       authObj.regsterUser(fullname,email,password);
});
