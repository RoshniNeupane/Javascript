//program to reverse number;
function reverseNumber(n) {
  //n=123456789
  let a = n.toString(); //a="123456789"
  let b = a.split(""); //b={1,2,3,4,5,6,7,8,9}
  let c = b.reverse(); //c{9,8,7,6,5,4,3,2,1}987654321
  let d = c.join("");
  return d; //d=987654321
  // console.log(d);   //987654321
}
// reverseNumber(123456789);
// reverseNumber(76543)

//Wap with function to check given number is odd or even

function check(num) {
  if (num % 2 == 0) {
    console.log("even");
  } else {
    console.log("odd");
  }
}
// check even or odd no after reversing
function example() {
  let a = reverseNumber(4567);
  check(a);
  console.log(a);
}

example();
let a = [1, 2, 3, 4, 5];
for (i = 0; i < a.length; i++) {
  console.log(a[i]);
}
a.forEach(function (item) {
  console.log(item);
});
function prime(n) {
  for (i = 2; i < n; i++) {
    if (n % i == 0) {
    return console.log("composite");
    } 
  }
  console.log("prime");
}
prime(2);

// function isPrime(n) {
// let r=prompt("enter any number")
//     for(i=2;i<n;i++){
//         if(n % i ===0 ){
//             return "composite";
//         }
//     }
//     return "prime";
// }

// console.log(isPrime(2));
let r= prompt("enter any number")
check(r)
function check(n)
if(n==1){
    return console.log("not a prime number") 
        if(n==2){
            return console.log("prime number")
        }
      }
