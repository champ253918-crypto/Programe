import axios from 'axios';
export async function Signupfunction(value: unknown) {
    try {
        const res = await axios.post("/api/signup", value);
        console.log(res.data);
    } catch (err) {
        if (axios.isAxiosError(err)) {
            console.log(err.response?.status);
            console.log(err.response?.data); // สาเหตุจริงอยู่ตรงนี้
        }
    }
}