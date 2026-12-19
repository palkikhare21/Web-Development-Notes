// console.log("task 1");
// console.log("task 2");

const { log } = require("async");

// setTimeout(()=>{
//     alert("take time.........")
// },5000)

// console.log("task 3");
// console.log("task 4");

//set interval


// setInterval(()=>{
//     console.log("timer tigger");
    
// },2000)

// let a=0
// let timer2=setInterval(()=>{
//     console.log(a);
//     a++
    
// })

// clearInterval(timer2)

// let n=0

// let num=setTimeout(()=>{
//     console.log(n);
//     n++
//     if (n<50){
//         clearInterval(num)
//     }
    
// },1000)

//call stack
let a=10
console.log(a);
setTimeout(() => {
    console.log("timer 1");
    
}, 2000);

console.log("task 1");

let int =setInterval(() => {
    console.log("timer 2");
    
}, 2000);

console.log("task 2");

setTimeout(() => {
    clearInterval(int)
}, 10000);



// call back queue
function openApp(callback) {
    setTimeout(()=>{
        console.log("app opened");
        callback()
        
    },2000)
}

function loadPro(callback){
    setTimeout(()=>{
        console.log("pro loaded");
        
    },3000)
}
function searchProd(callback){
    setTimeout(()=>{
        console.log("search");
        
    },3000)
}
function cart(callback){
    setTimeout(()=>{
        console.log("add to cart");
        
    },3000)
}
function order(callback){
    setTimeout(()=>{
        console.log("ordered");
        
    },3000)
}


