AOS.init();

new Typed("#typing",{
strings:[
"Cyborg Future 2077",
"Human + AI Evolution",
"Welcome To Tomorrow"
],
typeSpeed:70,
backSpeed:40,
loop:true
});

particlesJS("particles-js",{
particles:{
number:{value:80},
color:{value:"#00ffff"},
shape:{type:"circle"},
opacity:{value:0.5},
size:{value:3},
move:{enable:true,speed:2}
}
});

window.addEventListener("scroll",()=>{

let winScroll=document.body.scrollTop ||
document.documentElement.scrollTop;

let height=document.documentElement.scrollHeight-
document.documentElement.clientHeight;

let scrolled=(winScroll/height)*100;

document.querySelector(".progress-bar")
.style.width=scrolled+"%";

});