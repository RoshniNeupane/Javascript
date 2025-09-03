const URL="https://jsonplaceholder.typicode.com/posts/1"; //PATCH RW DELETE KO LAGI /1 LASTMA
const inputData= async (event)=>{

    event.preventDefault();
    
    const form=document.getElementById("postForm");
    const formData=new FormData(form);
    const title=formData.get("title")
    const body=formData.get("body");
    const data={
        title:title,
        body:body
    }
   const response=await fetch(URL,{
    method:"DELETE",   //PATCH LEKHNE PATCH GARNA KO LAGI//DELETE KO LAGI DELETE
    body: JSON.stringify(data),
    headers: {
     'content-type':'application/json'
    }
   });
   console.log(response)
}