var stanger = document.querySelector("h2");
var addFriend = document.querySelector("#add");
var remove = document.querySelector("#remove")

addFriend.addEventListener("click",function(){
    stanger.innerHTML = "Friends";
    stanger.style.color = "green"
    
})

remove.addEventListener("click", function(){
    stanger.innerHTML ="Stranger";
    stanger.style.color = "red"
})

