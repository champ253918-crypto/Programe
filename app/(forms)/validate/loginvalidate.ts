import * as Yup from 'yup';

export const validateformlogin = Yup.object().shape({
    email: Yup.string()
        .email('อีเมลไม่ถูกต้อง')
        .required('กรุณากรอกอีเมล'),
    password: Yup.string()
        .min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร')
        .required('กรุณากรอกรหัสผ่าน')
        .matches(/[a-zA-Z]/, 'Password can only contain Latin letters.'),
});