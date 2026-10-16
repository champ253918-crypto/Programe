import axios from 'axios';
export async function Signupfunction(value:unknown){
    await axios.post("/api/signup",value)
    .catch((err)=>{
        console.log(err.message)
    })
    .then((data)=>{
        // รอก่อนจะเอาข้อมูลทำไรต่อ
        console.log(data)
    })
}