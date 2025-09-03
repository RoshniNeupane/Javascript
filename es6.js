//arrow function
// const sum=(a,b) =>{
//      let add=a+b;
//     console.log(add);
// }
// sum(1,2);
// const sum=(a,b)=> a+b;
// console.log(sum(4,5));
let collegeInfo={
    name:"Nepathya College",
    address:{
        state: "Lumbini",
        country:"Nepal",
        localAddress:"manigram"},
    phone:"987654"
};
const{
    name, 
    address:{country,localAddress,state},
    phone,
}=collegeInfo;
console.log(name,country,localAddress,state,phone);
let colors=["yellow","black","pink","blue"];
const[color1,color2]=colors;
console.log(color1);
console.log(color2);
