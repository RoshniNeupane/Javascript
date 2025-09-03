// console.log(Math.random()*3);
// console.log (Math.floor(Math.random()*3));
// console.log("Promise Start")
// let promish = new Promise((ololve,reject)=>{
//     setTimeout(() => {
//      console.log("Promish Fullfillment");
//      resolve(60);
// },2000)
// })
// console.log("Promish done");
// console.log(promish);
// setTimeout(()=>{
//     console.log(promish);
// },5000);


// let promise1 =new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         //console.log("Promish1 Fulfillment");
//         resolve("True");
//     },2000)
// })
// let promise2 =new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//        // console.log("Promish2 Fulfillment");
//        //reject( new Error("Some Thing Went Wrong!!"));
//         //reject("False");
//         resolve("True")
//     },2000)
// })
// let promise3 =new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         //console.log("Promish3 Fulfillment");
//         resolve(60);
//     },2000)
// })
// promise1.then((value)=>{
//     console.log(value)
// }).catch((error)=>{
//     console.log(error)
// })
// promise2.catch((error)=>{
//     console.log(error)
// })
// let Promish3=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("This promish is resolve in 2 seconds!!")
//         resolve(60)
//     },2000)
// })
// Promish3.then((value)=>{
//     console.log(value);
//     let promish4=new Promise((resolve,reject)=>{
//         resolve("promish4")
//     })
//     return promish4;
// }).then((value)=>{
//     console.log("We are done!!");
//     console.log(value)
//     return 2;
// }).then((value)=>{
//     console.log("Now we are 100% done");
//     console.log(value)
// }) 

let promise1 =new Promise((resolve,reject)=>{
        setTimeout(()=>{
           // console.log("Promish1 Fulfillment");
          //  resolve("True");
        },1000)
    })
    let promise2 =new Promise((resolve,reject)=>{
        setTimeout(()=>{
          // console.log("Promish2 Fulfillment");
           //reject( new Error("Some Thing Went Wrong!!"));
            //reject("False");
           // resolve("True")
        },2000)
    })
    let promise3 =new Promise((resolve,reject)=>{
        setTimeout(()=>{
           console.log("Promish3 Fulfillment");
            //resolve(60);
        },3000)
    })
let ros=Promise.all([promise1,promise2,promise3])
ros.then((value)=>{
    console.log(value);
})