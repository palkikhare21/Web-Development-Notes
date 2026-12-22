let users={
    name:"palki",
    age:30,
    address:{
        city:"hyd",
        state:"tg"
    }
}

console.log(users);

let res=JSON.stringify(users)
console.log(res);


let obj=`
{
    "name":"palki",
    "age":23
}`

console.log(obj);
let parseRes=JSON.parse(obj)
console.log(parseRes);
// result 
// { name: 'palki', age: 30, address: { city: 'hyd', state: 'tg' } }
// {"name":"palki","age":30,"address":{"city":"hyd","state":"tg"}}

// {
//     "name":"palki",
//     "age":23
// }
// { name: 'palki', age: 23 }

// fetchhhhhh

/*
let base_url="https://dummyjson.com/users"
function getData(){
    let response=fetch(base_url)
    response.then((res)=>{
        return res.json()
    }).then((res)=>{
        console.log(res);
        
    }).catch((err)=>{
        console.log(err);
        
    }) //promise chaining
}
getData()*/


