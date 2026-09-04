"use server"

export const loginAction =async(formdata:FormData)=>{
  
console.log(formdata);
const email = formdata.get("email")
const password = formdata.get("password")

const payload={
    email,
    password
}
const res = await fetch(`${process.env.BACKEND_API_URL}/api/auth/login`,{
    method:"POST",
    headers:{
        "content-Type":"application/json"
    },
    body: JSON.stringify(payload)
})
const result =await res.json();
console.log(result);
}