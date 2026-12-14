let obj1={
    name:"palki",
    age:22

}

let obj2={
    color:"red", 
    ...obj1

}
console.log(obj2);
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