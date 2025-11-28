import {auth,provider} from "./firebaseconfig.js";
import {  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  signInWithPopup,
  onAuthStateChanged,

 } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

export class Authorize{

    constructor(){
     this.defaultprofileimg ="https://cdn-icons-png.flaticon.com/512/149/149071.png";
    //  console.log(window.location.pathname);
    //  console.log(window.location.pathname.replace(/\/[^/]*$/,'/'));///l52chatroomwithauth/
    //  console.log(window.location.pathname.replace(/[^/]*$/,''));///l52chatroomwithauth/

     // ^ start with  ='/^abc/'       =abc...
     // $ end with    = '/abc$/'      = ...abc
     // *quantifier  0 or more   ='/a*/'         = aaaa
     // *$ quanitifier + end = '/[0-9]*$/'=

    //  console.log(/^a/.test("abc")); // true => start with a
    //  console.log(/^a/.test("bca")); //false  => start with a 
     
    //  console.log(/[^a]/.test("abc")); // true => b and c are not a
    // console.log(/[^a]/.test("bc"));  // true => b and c not a
    // console.log(/[^a]/.test("bac"));//true => b and c are not a
    // console.log(/[^a]/.test("bca"));//true => b and c are not a
    // console.log(/[^a]/.test("a"));//false => a
    // console.log(/[^a]/.test("aa"));//false => a 
    }

    //helper to redirect relative to current directory

     redirectTo(page){
        const base = window.location.pathname.replace(/\/[^/]*$/,'/');
        window.location.href = base + page;
     }

    //Register user with fullname email & password
   async  regsterUser(fullname,email,password){

    console.log("EMAIL:", email);
    console.log("PASSWORD:", password);
    console.log("FULLNAME:", fullname);
    try{
      const userCredential=  await createUserWithEmailAndPassword(auth, email, password)
      const user = userCredential.user;
  
           console.log(user);
  
          //  Update user profile
        await  updateProfile(user,{
            displayName: fullname, photoURL:this.defaultprofileimg
          }).then(() => {
  
            console.log(user);
  
        //  save Username  locally
              this.setLocalName(user);
                  // Redirect to profile.html
            // window.location.href="../index.html";
            this.redirectTo("index.html");
          });
  
  
       
  
    }catch(error){
      console.log("Error registering users : " , error);
      window.alert(error.message);
    }

    }
    //Login user with email & password

    async loginUser(email,password){


      try{
        const userCredential = await signInWithEmailAndPassword(auth,email,password);
        const  user = userCredential.user;
    

          // console.log(user);

          //set name to localstorage
          this.setLocalName(user);

            // Redirect to profile.html
          // window.location.href="../index.html";
          this.redirectTo("index.html");
    
      }catch(error){
        console.log("Error Login users : " , error);
        window.alert(error.message);
      }
    }

    //Logout user 

    async logoutUser(){

      try{
         await signOut(auth);

         //unset name from localstorage

         this.unsetLocalName();

         //Redirect to signin.html
        //  window.location.href="../signin.html";
         this.redirectTo("signin.html");
      }catch(error){
        console.log("Error Logout  users : " , error);
        window.alert(error.message);
      }
    }

    //Reset password

   async resetPassword(email,msgElement){

        try{
          await sendPasswordResetEmail(auth, email);
          msgElement.textContent=`Password reset email send. Please check your box.`;
          msgElement.style.color = "green";
          msgElement.style.fontSize ="11px";
        }catch(error){
          console.error("Error sending password reset email = ",error.message);
          window.alert(error.message);

          msgElement.textContent=`Error : ${error.message}`;
          msgElement.style.color = "red";
          msgElement.style.fontSize ="11px";
        }
      }

      //Google Login

async googleLogin(){
          try{

            const result =await signInWithPopup(auth, provider);

            //set name to localstorage
            this.setLocalName(result.user);

                 //Redirect to index.html
          // window.location.href="../index.html";
          this.redirectTo("index.html");

          }catch(error){
            console.log("Error with google sign-in  : " , error);
            window.alert(error.message);
          }
      }

      //Check if user is logged in
      isLoggedIn(){
        onAuthStateChanged(auth, (user) => {
          if (user) {
          
         
          } else{
                         //Redirect to signin.html
                        //  window.location.href="../signin.html";
                        this.redirectTo("signin.html");
          }
    
    
        });
      }

      //Get current user
      getUser(callback){
        onAuthStateChanged(auth, (userdata) => {
          if (userdata) callback(userdata);
         });
  
      } 

      //Local storage helper methods

      setLocalName(userdata){
         localStorage.setItem("username", userdata.displayName || "Guest");
      }


      
      //Local storage helper methods
      unsetLocalName(){
        localStorage.removeItem("username");
      }
    
    }



    // 24AU


    //2OA



    // 12OA