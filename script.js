// var buttons= document.querySelectorAll(".button") //class ko lagi
// console.log(buttons)
// var buttons=document.querySelectorAll("#buttons")
// // console.log(buttons)
// // String=String.
// let a=[1,2,3,4]
// a.forEach(function(number){
//     console.log(number);
// })
// Array.from(buttons).forEach((button)=>{
//     button.addEventListener("click",(e))
// })
var string="";
var buttons=document.querySelectorAll(".button");
Array.from(buttons).forEach((button)=>{
    console.log(button);
    button.addEventListener("click",function(e){
        if(e.target.innerHTML=="="){
            string=eval(string);
            document.querySelector("input").value=string;
        }else if(e.target.innerHTML=="c"){
            string="";
            document.querySelector("input").value=string;
        } else{
            string=string+e.target.innerHTML;
            document.querySelector("input").value=string;
        }
        // string=string+e.target.innerHTML;
        // document.querySelector("input").value=string;
    });
});
         
