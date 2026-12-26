let car={
    brand:"bmw",
    color:"black",
    price:"1m"
}
localStorage.setItem("car",JSON.stringify(car))

console.log(JSON.parse(localStorage.getItem("car")));

console.log(localStorage.length);

// localStorage.removeItem("car")
// localStorage.clear()
