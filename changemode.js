const body =document.querySelector("body");
const toggles=document.getElementById("toggleDark");
toggles.addEventListener("click",function(e){
    // console.log(e);
    // console.log(this);
    this.classList.toggle("bi-moon");
    if(this.classList.toggle("bi-brightness-high-fill")){
        body.style.background="white";
        body.style.color="black";
        body.style.transition="2s";

    }else{
        body.style.background="black";
        body.style.color="white";
        body.style.transition="2s";
    }
})

