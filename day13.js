//objects in js
let i=2;
let a=i;
console.log(a);
let car={
    name:"BMW",
    Prce:200
}
let car2=car;
car2.place="butwal";
console.log(car.place);
console.log(car2.name);
//copying object
// let collegeInfo={name:"Nepathya College",address:"Manigram"};
// let collegeInfo2= Object.assign({},collegeInfo);
// collegeInfo2.address="Shankarnagar"
// console.log(collegeInfo);
// console.log(collegeInfo2);
// let collegeInfo2={...collegeInfo,address:"Shankarnagar"};     //...spread operator
// collegeInfo2.address="Shankarnagar"
// console.log(collegeInfo2);
let collegeInfo={
    name:"nepathya college",
    address:{
        ward:5,
        street:"random street",
        state:"lumbini"
    }
   
}

// let collegeInfo2={...collegeInfo};
// let collegeInfo2=JSON.parse(JSON.stringify(collegeInfo));
let collegeInfo2=structuredClone(collegeInfo);
collegeInfo2.address.state="Bagmati";
console.log(collegeInfo)
console.log(collegeInfo.address.state)
console.log(collegeInfo2.address)

