import axios from 'axios';
export async function Signupfunction(value:unknown){
    await axios.post("/api/signup",value)
    .catch((err)=>{
        if(err instanceof Error){
            console.log(err.message);
        }
        console.log(err);
    })
    .then((data)=>{
        console.log(data)
        return data
    })
}