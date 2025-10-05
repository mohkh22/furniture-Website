

let btnmenu = document.getElementById("btnmenu");
let nav = document.getElementById("nav");
let header = document.getElementById("header");
let icons = document.getElementById("icons");
let navitems = document.getElementById("navitems");
btnmenu.addEventListener("click", () => {
    if(nav.classList.contains("display")){
         header.style.display ="block"; 
         nav.classList.remove("display");
        nav.style.flexDirection = "column";
        navitems.style.flexDirection = "column";
        icons.style.flexDirection = "column";
    }
    else{
        header.style.display = "flex";
        nav.classList.add("display");
        nav.style.flexDirection = "row";
         navitems.style.flexDirection = "row";
        icons.style.flexDirection = "row";
    }
   
});