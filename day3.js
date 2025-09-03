//string
let collegeName="nepathya"
console.log(collegeName.length)  //calculates length of a string
console.log(collegeName.toUpperCase())
console.log(collegeName.toLowerCase())
console.log(collegeName.slice(0,4))  //writting word in separate line giving condition like 0-3
  //split method
  let commaString="Nepathya,College";
  let spaceString="Nepathya College"
  console.log(commaString.split(","));
  console.log(spaceString.split(" "));
   //numbers
   let num1="5"
   console.log(typeof num1);
   let num2=parseInt(num1);  //changes string to number
   console.log(typeof num2)
   console.log(parseInt("someRandomString"));
   let num3=18
   console.log(typeof num3.toString())
   console.log(num3.toString(2)) //changes into binary
   console.log(num3.toString(16)) //to hexa
   let num4=5.6754652786
   console.log(num4.toFixed(0))
   console.log(num4.toFixed(1))
    //check age
    let age=19
    if(age>18){
        console.log("you can vote")
    }
    else{
        console.log("you cannot vote")
    }
    //to check number greater than 0 or smallest than 0
    let value=-1
    if(value>1){
        console.log("greater than 0");

    }
    else{
        console.log("smaller than 0")
    }