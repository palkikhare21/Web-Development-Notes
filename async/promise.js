let p1=new Promise((resole,reject)=>{
    // console.log(resole);
    // console.log(reject);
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
