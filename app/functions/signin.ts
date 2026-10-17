import axios from 'axios';


export async function Signinfunction(values:string | any) {
    if(!values){
        console.log("พบค่าว่าง")
    }else{
        await axios.post("/api/signin",values)
        .catch((err:unknown)=>{
            if(err instanceof ErrorEvent){
                console.log("Error log:",err.message);
            }
            return null
        })
        .then((data)=>{
            // redirect
            window.location.href= "/";
        })
    }
}