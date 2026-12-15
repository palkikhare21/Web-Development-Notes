// let obj1={
//     name:"palki",
//     age:22

// }

// let obj2={
//     color:"red", 
//     ...obj1

// }
// console.log(obj2);
// 
// {color: 'red', name: 'palki', age: 22}
// age
// : 
// 22
// color
// : 
// "red"
// name
// : 
// "palki"
// [[Prototype]]
// : 
// Object

// let arr=["java","python","sql","mongodb"]
// let{p,q,r,s}=arr
// let[,q,,s]=arr


// console.log([,q,,s]);   //[empty, 'python', empty, 'mongodb']
// 1 : "python"
// 3: "mongodb"

// let arr3=[1,2,3,...30]
// let[a,b,c,...d]=arr3
// console.log(arr3);

let person={
    pName:"hulk",
    age:20,
    address:{
        city:"hyd",
        pin:45974
    }
}

let {age,pName,address}=person
let {city,pin}=person.address
console.log(pin);
console.log(age);

