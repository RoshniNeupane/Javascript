//function
// function print () {
// console.log("we are coders")
// }
// function sum(a,b){
//     let sum=a+b;
//     console.log(sum);
// }
// sum(10,11);
// sum(5,10);
// sum(2,5)
function sum(a,b){
    let c= a+b;
    return c;
}
let d=sum(10,20);
console.log(d)
console.log(sum(10,20));
//program to reverse number;
function reverseNumber(n){  //n=123456789
let a=n.toString();  //a="123456789"
let b=a.split("");   //b={1,2,3,4,5,6,7,8,9}
let c=b.reverse();   //c{9,8,7,6,5,4,3,2,1}987654321
let d=c.join("");   //d=987654321
console.log(d);   //987654321
}
reverseNumber(123456789);
reverseNumber(76543);


function reverse(n){
    let 
    a=n.toString();
    return a.split("").reverse().join("");
}
console.log(reverse(1245));
let a=reverse(1245)
console.log(a)

//Wap with function to check given number is odd or even
 function check(num){
//  let c=prompt("Enter any number")
    if (num%2==0) {
    console.log("even") }

    else {
        console.log("odd")
    }
 
 }

 let num = reverse(2234);
check(num);   

//WAP to reverse and check if it is even or odd


// function check()
    //  let num= reverse
    (67)
    
    //    if (c%2==0) {
    //    console.log("even") }
   
    //    else {
    //        console.log("odd")
    //    }
    // }
    // check(reverseNumber(67))






    