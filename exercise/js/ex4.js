// const container= document.getElementById("container")
// // console.log(container)
// function showPopup(){
//     container.style.opacity="1"
// }

// function closePopup(){
//     container.style.opacity="0"
// }
const container = document.getElementById("container");
const openBtn = document.querySelector('button[onclick="showPopup()"]');

function showPopup() {
    container.classList.add("show");
    if (openBtn) {
        openBtn.style.display = "none";
    }
}

function closePopup() {
    container.classList.remove("show");
    if (openBtn) {
        openBtn.style.display = "inline-block";
    }
}
