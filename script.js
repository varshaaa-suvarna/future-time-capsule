let timer;

function lockCapsule(){

let message=document.getElementById("message").value;
let unlockDate=document.getElementById("unlockDate").value;

if(message===""||unlockDate===""){
alert("Enter message and date");
return;
}

let unlockTime=new Date(unlockDate).getTime();

localStorage.setItem("capsuleMessage",message);
localStorage.setItem("capsuleTime",unlockTime);

startTimer();
}

function startTimer(){

let message=localStorage.getItem("capsuleMessage");
let unlockTime=localStorage.getItem("capsuleTime");

if(!message||!unlockTime) return;

timer=setInterval(function(){

let now=new Date().getTime();
let distance=unlockTime-now;

if(distance<=0){

clearInterval(timer);

document.getElementById("countdown").innerHTML="🔓 Capsule Opened!";
document.getElementById("capsuleResult").innerHTML=message;

localStorage.clear();

return;
}

let days=Math.floor(distance/(1000606024));
let hours=Math.floor((distance%(1000606024))/(10006060));
let minutes=Math.floor((distance%(10006060))/(100060));
let seconds=Math.floor((distance%(100060))/1000);

document.getElementById("countdown").innerHTML=
"⏳ Unlocks in: "+days+"d "+hours+"h "+minutes+"m "+seconds+"s";

},1000);
}

startTimer();