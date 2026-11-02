import * as Yup from 'yup';

export const validateformregister = Yup.object().shape({
    fullname: Yup.string()
        .required('กรุณาระบุชื่อ-นามสกุล')
        .min(6, 'ความยาวอักษร 6 ตัวอักษร'),
    phone: Yup.string()
        .required('กรุณาระบุหมายเลขโทรศัพท์')
        .min(10, 'ความยาวอักษร 10 ตัวอักษร'),
    email: Yup.string()
        .email('อีเมลไม่ถูกต้อง')
        .required('กรุณากรอกอีเมล'),
    password: Yup.string()
        .min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร')
        .required('กรุณากรอกรหัสผ่าน')
        .matches(/[a-zA-Z]/, 'Password can only contain Latin letters.'),
    confirmpassword: Yup.string()
        .min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร')
        .required('กรุณากรอกรหัสผ่าน')
        .matches(/[a-zA-Z]/, 'Password can only contain Latin letters.')
        .oneOf([Yup.ref('password')], 'Passwords must match'),

});