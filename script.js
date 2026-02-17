function scrollToSection(id){
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function toggleMenu(){
    document.querySelector("nav").classList.toggle("active");
}
