//
// let arr=[5,7,8,9];
// let result=[];
// for(i=0;i<arr.length;i++){
//     // console.log(arr[i]);
//   let product=arr[i]*2
//   result.push(product);
// }
// console.log(result) ;
// let result1=arr.map((_element,index)=>_element **2);   //square
// console.log(result1)

//filter
// let arrr=[1,2,3,4]
// let result3=arrr.filter((_element)=>_element%2===0);
// console.log(result3)

//accumulator
let arr=[1,2,3,4,5];
// let sum=1;
// for(i=0;i<arr.length;i++);
// {
//     sum=sum+arr[i]
// }
// console.log(sum)
let sum=arr.reduce((acc,currState)=>acc+currState,0)
console.log(sum )
