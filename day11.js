//objects

let person={


firstName: "Roshni",LastName:"Neupane",Age:19,
}
console.log(person)
document.getElementById("demo").innerHTML=person.firstName
let text="";
       for(x in person){
       text=person[x]; 
       console.log(text);
       console.log(x)
       }
    //    console.log(text)
    let a="roshni";
    console.log(a)
    b="neupane"
    console.log(a)
       function ros(){
       let a="name";
        console.log(a)
       }
       ros();
       c="ros";
       console.log(c)
       console.log(a + b);
       let e=20;
       function sum(){
        let d=10
        if(d>=10){
        add=d+e; 
       }
       console.log(add);
    }
    sum()
   let f=10;
   function print(){
    let g=2;
    if(f<5){
         mul=f*g;
    }
    if(mul<30){
      }  
      console.log(mul)
   }
   print();
