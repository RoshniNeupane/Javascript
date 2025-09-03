//objects in js
//syntax 1
let cars={
    name:"BMW", price:"100k",speed:"200mph",gear:5
}
console.log(cars.name)
console.log(cars.gear,cars.name,cars.price)
console.log(typeof cars);
cars.insurance="50k"
console.log(cars.insurance)
//syntax 2
let college= new Object();
college.name="nepathya"
console.log(college);{}
console.log(college['name']);
let keyName='name';
console.log(college[keyName]);
let keys=Object.keys(cars);
console.log(keys);
for(i=0;i<keys.length;i++){
    let key=keys[i]
    console.log(cars[key])
}
let num=1;
let num2=num;
num2=3;
console.log(num);
console.log(typeof num)
let obj={collegeName:"Nepathya"};
let obj2=obj;
obj2.collegeName="Another college";
console.log(obj.collegeName)
console.log(typeof obj)
let arr=[4,5,6,7]
arr2=arr;
arr2.push(15);
console.log(arr);
console.log(typeof arr2)





