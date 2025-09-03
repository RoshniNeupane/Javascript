let name="Roshni"
console.log("My name is:"+name);
let a="Roshni"
let b="Neupane"
console.log(a+b)
console.log(a+""+b)
let Name="Roshni"
console.log(`my name is ${Name}`)
let age=19;
let message=(age>=18)?"you are an adult":"you are not an adult"
console.log(message)
let num=3;  //if else else loop
if(num>0){
    console.log("number is positive")
    if(num%2===0){
        console.log("number is even")
    }
    else{
        console.log("number is negative")
    }
}
//switch case
let c=3;
switch(c){
    case 1:
        c="one"
        break;
        case2:
        c="two"
        break;
        case3:
        c="three"
        break;
        detault:
        c="not found"
        break;
    }
    console.log(`the value is:${c}`)
    let num1=prompt("Enter the operation you want to perform(eg:+-/*) ")
    let num2=prompt("Enter a number")
    let num3=prompt("Enter another number")
    switch(num1){
        case"+":
        num1=parseInt (num2)+ parseInt (num3)
        alert(`the sum is:${num1}`)
        break;
        case"-":
        num1=num2-num3
        alert(`the difference is:${num1}`)
        break;
        case"/":
        num1=num2*num3
        alert(`the division is:${num1}`)
        break;
        case"%":
        num1=num2%num3
        alert(`the mod is:${num1}`)
        break;
        default:
            num1="operation not found"
    }
    console.log(`the value is ${num1}`)