"use server"
export async function addToCartAction(productId : string){
       const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart' , {
           method:'POST',
           headers:{
            token:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3YWE2YWM3ZmE3ODk1ZTgxZjY3YjRlNCIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzM5NzIyOTU2LCJleHAiOjE3NDc0OTg5NTZ9.8gCtCXvX73cV79YPex9Bup3dlfzpLextZYxfk4RFKIo',
               "Content-Type": "application/json" 
           },
           body:JSON.stringify({productId}) 
        });
        const data = await response.json();

     return data   

}
   
