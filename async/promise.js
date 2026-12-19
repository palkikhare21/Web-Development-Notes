// promise creation
// primise is a javascript in build object which will give result of success n failer of 


let p1=new Promise((resole,reject)=>{
    console.log(resole);
    console.log(reject);
    // resole("promise fullfilled")
    reject("promise failed...")

})
console.log(p1);
p1.then((res)=>{
    console.log(res);
    
}).catch((err)=>{
    console.log(err);
    
}).finally(()=>{
    console.log("setteled.......");
    
})


// promise chaining

let p2=new Promise((res,rej)=>{
    res(10)
})
p2.then(res=>{
    console.log(res);
    return res*2
    
}).then(res=>{
    return res*2
}).then(res=>{
    console.log(res);
    return res*2
    
}).then(res=>{
    console.log(res);
    return res*2
}).then(res=>{
    console.log(res);
    return res*2
}).then(res=>{
    console.log(res);
    
}).catch((err)=>{
    console.log(err);
    
})