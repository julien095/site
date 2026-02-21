let menuToggle = document.getElementById("menuToggle")
let navLinks = document.getElementById("navLinks")
let themeBtn = document.getElementById("themeBtn")

if(menuToggle){
    menuToggle.onclick = function(){
        navLinks.classList.toggle("show")
    }
}

if(themeBtn){
    themeBtn.onclick = function(){
        document.body.classList.toggle("dark")

        if(document.body.classList.contains("dark")){
            themeBtn.innerText = "jour"
        } else{
            themeBtn.innerText = "soir"
        }
    }

}

