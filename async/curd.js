
let base_url = "http://localhost:3001/users";

// GET: Fetch all users
async function getData() {
    let res = await fetch(base_url, {
        method: "GET"
    });

    let response = await res.json();
    console.log("GET:", response);
}

// POST: Add a new user
async function postData() {
    let newUser = {
        name: "palak",
        age: 22
    };

    let res = await fetch(base_url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
    });

    let response = await res.json();
    console.log("POST:", response);
}

// PUT: Replace complete user data
async function uptName() {
    let newUser = {
        name: "abhinaya",
        age: 22
    };

    let res = await fetch(`${base_url}/4`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
    });

    let response = await res.json();
    console.log("PUT:", response);
}

// PATCH: Update only age
async function updateAge() {
    let res = await fetch(`${base_url}/5`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            age: 34
        })
    });

    let response = await res.json();
    console.log("PATCH:", response);
}

// DELETE: Delete user
async function dltUser() {
    let res = await fetch(`${base_url}/1`, {
        method: "DELETE"
    });

    console.log("DELETE status:", res.status);
}

// Call functions one by one for practice
getData();
// postData();
// uptName();
// updateAge();
// dltUser();




// let base_url="http://localhost:3000/users "

// async function getData() {
//     let res await fetch(base_url,{
//         method:"GET"
//     })
//     let response=await res.json()
//     console.log(response);
    
    
// }
// getData




// async function postData(){
//     let newUser={
//         name:"palak",
//         age:22
//     }
//     let res=await fetch(base_url,{
//         method:"POST",
//         headers:{"content-type":"json"},
//         body:JSON.stringify(newUser)
//     })
//     let response=await res.json()
// }

// postData()

// // PUT
// async function uptName() {

//     let newUser={
//         name:"abhinaya",
//         age:22
//     }
//     let res=await
//     fetch('${base_url}/4',{
//         method:'PUT',
//         header:{"Content-type":"json"},
//         body:JSON.stringify(newUser)
//     })
    
// }

// // PATCH
// async function uptName() {

//     let res=await
//     fetch('${base_url}/5',{
//         method:'PATCH',
//         header:{"Content-type":"json"},
//         body:JSON.stringify({age:34})
//     })
    
// }


// // delete
// async function dltUser(){
//     let respo=await
//     fetch('${base_url}/1',{
//         method:'DELETE'
//     })

//     let res=await respo.json
// }

// dltUser()
// getData()