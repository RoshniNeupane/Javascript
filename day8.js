//nested loop
// for(i=0;i<5;i++){
//     for (j=0;j<5;j++){
//         console.log("inside inner loop");

//     }
//     console.log("outside outer loop");
// }
//next example
// for(i=1;i<=5;i++){
//     let test=[];
//     for(j=1;j<=i;j++){
//         console.log(test.join(","));
//     }
// }


for(i=1;i<=10;i++){
    console.log(`Table of ${i}`);
    for(j=1;j<=10;j++){
        mul=i*j
        console.log(`${i}*${j}=${mul}`)
    }
}
//arrays
// let arr=[1,2,3,4,5]   //let a=1 ,let b=2, let c=3
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);
// console.log(arr[4]);
// console.log(arr[5]);

// let newArray=[] //empty array
// newArray.push(1);
// newArray.push(8)
// newArray.push(10)
// newArray.push("string");
// console.log(newArray);
// console.log(newArray.length);
// newArray.pop() //last ko hatauxa
// console.log(newArray)
// newArray.shift() //first ko hatauxa
// console.log(newArray);
// newArray.unshift("element-at-first") //agadi value thapxa
// console.log(newArray)
//newArray.indexOf()
let sum=0
let arr=[1,4,0,7,100,88,32];

for(i=0;i<arr.length;i++){
    console.log(arr[i]);
   sum=sum+arr[i]
}
console.log(sum) 

