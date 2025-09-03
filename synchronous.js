//synchronous
// let name=prompt("Enter your name");
// let age=prompt("Enter your Age;");
// console.log("Start")
// console.log(`My Name is ${name} and I am ${age} years old`)
// console.log("We are all human beings!!")
// console.log("End")

//Asynchronous
// console.log("Start");
// setTimeout(function(){
//     console.log("My name is Roshni Neupane!!")
// },3000);
// console.log("end")

//callback
function loadScript(link,callbacks){
let script = document.createElement('script');
script.src=link;
callbacks();
document.body.appendChild(script);
}
function hello(){
    alert("Hello roshni where are you??")
}
loadScript("www.google.com",hello);
