// async function printing(){
//     console.log("Hello Everyone!!")
//     return 25;
// }

// printing().then((value)=>{
//     console.log(value)
// }).catch((error)=>{
// console.log(error)
// })
// let climate_b=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         //resolve(`Climate of butwal is 28 degree`)
//         reject(`Error on fetching climate`)
//     },2000)
// })
// let climate_t=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve(`Climate of Tilottama is 32 degree`)
//     },3000)
// })
// climate_b.then((value)=>{
//     console.log(value);
// })
// climate_t.then((value)=>{
//     console.log(value)
// })
// climate_b.catch((error)=>{
//     console.log(error)
// });
// const calculate_tem=async()=>{
//     let climate_b=new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(`Climate of butwal is 28 degree`)
           
//         },2000)
//     })
//     let climate_t=new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(`Climate of Tilottama is 32 degree`)
//         },7000)
//     })
//     console.log(`please wait data is fetching from database!!`);
//     console.log(`We are fetching the temperature of butwal!!`)
//     const climate_b_v= await climate_b;
//     console.log(`Temperature of butwal is:${climate_b_v}`)
//     console.log(`We are fetching the temperature of Tilottama!!`)
//     const climate_t_v=await climate_t;
//     console.log(`Temperature of Tilottama is:${climate_t_v}`)
// }
// calculate_tem();
// function async(){
//     let climate_t=new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(`Climate of Tilottama is 32 degree`)
//         },7000)
//     }) 
// const sum=async()=>{
//     let climate_Butwal= new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(22);
//         },2000)
//     })
//     let climate_Tilottama= new Promise((resolve,reject)=>{
//         setTimeout(()=>{

//             resolve(22);
//         },2000)
//     })
// }
//     let climate_b=new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(`Climate of butwal is 28 degree`)
           
//         },2000)
// })
// console.log(climate_t)
// console.log(climate_b)

// async()
// const checkClimate= async()=>{
//     const climate_Butwal=new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(25);
//         },5000)
//     })
    
//     const a=await climate_Butwal;
//     const b=await climate_Tilottama;
//     add= a+b;
//     console.log(add);
// }
// sum();

//error objects
try{
    let a=20
    console.log(a)
}catch (error){
    console.log(error);}finally{
        console.log("I always run")

    }
    // console.log(error.name);
    // console.log(error.message);
