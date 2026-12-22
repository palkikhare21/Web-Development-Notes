console.log("sync statment 1");
console.log("sync statment 2");

setTimeout(() => {
    console.log("timer 1");
    
});

Promise.resolve().then(()=>{
    console.log("promise 1");
    
})

Promise.resolve().then(()=>{
    console.log("promise 2");
    
})

setTimeout(() => {
    console.log("timer 2");
    
});

console.log("sync statement 3");
