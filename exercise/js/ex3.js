const heading= document.getElementById("heading")

// function changeColor(){
//     heading.style.color="yellow"
//     // heading.style.backgroundColor="green"
//     heading.style.background="green"
// }
let isClick=false;
function changeColor(){
    isClick=!isClick
    if(isClick){
        heading.style.color="white"
        heading.style.background="yellow"
    }
    else{
        heading.style.color="black"
        heading.style.background="pink"
    }
}