const list=document.querySelector(".navlist");
const ham=document.querySelector(".fa-bars");


ham.addEventListener("click",()=>{
ham.classList.toggle("fa-x");
list.classList.toggle("navlist-active");

})