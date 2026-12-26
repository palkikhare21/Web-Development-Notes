let haeding1=document.getElementById("cont1")
let haeding2=document.getElementsByClassName("para")
let tagname=document.getElementsByTagName("h1")
console.log(haeding1);
console.log(haeding2);
console.log(tagname);

let q1=document.querySelector("#cont1")
let q2=document.querySelectorAll(".para")
console.log(q1);
console.log(q2);
// ------------------

let cont=document.querySelector("#box")
let btn=document.querySelector("#btn")
btn.addEventListener("click",(e)=>{
    cont.style.backgroundColor="red"
})
