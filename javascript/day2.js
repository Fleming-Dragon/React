// let button = document.querySelector(".btn");

let button = document.querySelectorAll(".btn");

console.log(button[0])

let para = document.getElementsByClassName("txt")

console.log(para[0])

button[0].addEventListener("click" , function () {
    para[0].style.display = "none";
})



// implement proper hide unhide button 