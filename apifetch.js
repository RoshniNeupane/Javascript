 const URL ="https://jsonplaceholder.typicode.com/users";
 //httpReq -> GET, POST, PATCH, DELETE, PUT
 //statusCode ->
 //2XX -> 200= DATA RESPONSE SUCCESS VAYE STATUS 200   , 201= DATA FETCH VAYE
 //3XX -> 301=REDIRECT CODE
 //4XX -> 404 = ERROR ,403= FORBIDDEN(UNAUTHORIZED ACCESS)
 //5XX -> 500 =  SERVER ERROR(SERVER CRASH) 

 const fetchData =async()=>{
    let data;
    try{
        data=await fetch(URL);
    }catch(error){
        alert(error.message);
    }
 }
 //const fetchData =async()=>{
    const data=await fetch(URL);
    const response =await data.json();
    const divElement =document.getElementById("data");
    
  response.map((_data)=>{
    const pElement=document.createElement('p');
    pElement.textContent=`Longitude: ${_data.address.geo.lng} Latitude: ${_data.address.geo.lat}`;
    //pElement.textContent= _data.name;
    pElement.style.color='purple';
    pElement.style.fontWeight='900';
    
    divElement.appendChild(pElement);
    
    })
    

