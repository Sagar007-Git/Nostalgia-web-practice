

function validation(){
    var cont = document.querySelector("#imail");
    var mail = document.getElementById("email").value;
    var text = document.querySelector("h2");
    var pattern = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
            if(mail.match(pattern))
    {
        
            cont.classList.add("valid");
            cont.classList.remove("invalid");
            text.innerHTML = "Valid Email";
            text.style.color= "green";
        }else{
            
            cont.classList.remove("valid");
            cont.classList.add("invalid");
            text.innerHTML = "Invalid Email";
            text.style.color= "red";
        }
        if (mail == "")
        {
            console.log("35656")
            cont.classList.remove("valid");
            cont.classList.remove("invalid");
            text.innerHTML = "";
            text.style.color= "#fff";
        }
        }