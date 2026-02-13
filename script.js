/* Typing Effect */
const text="Socials";
let i=0;

function type(){
if(i<text.length){
document.getElementById("typing").innerHTML+=text.charAt(i);
i++;
setTimeout(type,60);
}
}
type();

/* Fade On Scroll */
const faders=document.querySelectorAll(".fade");

window.addEventListener("scroll",()=>{
faders.forEach(el=>{
const rect=el.getBoundingClientRect().top;
if(rect<window.innerHeight-100){
el.classList.add("show");
}
});
});

/* Copy Discord */
function copyDiscord(){
navigator.clipboard.writeText("swingerbox19");
alert("Copied to clipboard!");
}

/* Fake Signup */
function signup(){
let email=document.getElementById("email").value;
let list=JSON.parse(localStorage.getItem("emails"))||[];

if(!email){
document.getElementById("msg").innerText="Enter an email";
return;
}

if(list.includes(email)){
document.getElementById("msg").innerText="Already joined!";
return;
}

list.push(email);
localStorage.setItem("emails",JSON.stringify(list));

document.getElementById("msg").innerText="You're in!";
}
