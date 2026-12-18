//kwydown
const input= document.getElementById("input");

input.addEventListener("keydown", (event)=>{
    console.log(event.type)
    console.log(event.key)
    console.log(event.target)
})

