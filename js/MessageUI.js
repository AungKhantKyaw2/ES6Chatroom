export class MessageUI{

     constructor(ul){
        this.ul =ul;
     }


    //  clear li 
     clearli(){
         this.ul.innerHTML = "";
     }


    // render li 

    renderli(dataObj){
         console.log(dataObj);


         const when = dateFns.formatDistance(dataObj.createdAt.toDate(),new Date(),{addSuffix:true});
         const htmllitag = `
         
          <li class="list-group-item">
                                    <span class="username">${dataObj.username}</span>
                                    <span class="message">${dataObj.message}</span>
                                    <div class="time">
                                         ${when}
                                    </div>
         </li> 
         
         `;

         this.ul.innerHTML += htmllitag;
    }

    userInfo(data){

        
        console.log(data);

        const uid = data.uid;
        const email = data.email;
        const fullname = data.displayName;
        const photourl = data.photoURL;
        const createdtime = data.metadata.creationTime;
          
        //cdn 
        const formatteddate= dateFns.format(new Date(createdtime),"dd MMM yyyy");

        const html = `
                <li class="list-group-item border-0"><img src="${photourl}" width="50" alt="Profile Picture"/></li> 
                <li class="list-group-item border-0">UID : ${uid}</li> 
                <li class="list-group-item border-0">Display Name: ${fullname}</li> 
                <li class="list-group-item border-0">Email : ${email}</li> 
                <li class="list-group-item border-0">Created At : ${formatteddate}</li> 
        `;
        this.ul.innerHTML = html;
    }
}



// 17MU 





// 3CR 