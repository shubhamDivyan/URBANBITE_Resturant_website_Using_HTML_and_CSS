const menuBtn=document.querySelector(".menu-btn");
const navLink=document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{
    navLink.classList.toggle("active");
})