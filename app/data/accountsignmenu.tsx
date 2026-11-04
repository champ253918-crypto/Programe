export const Accountmenu = [
    {label:"กลับหน้าแรก",link:"/"},
    {label:"ข้อมูลบัญชีผู้ใช้",link:"/account",
        children:[
            {label:"ข้อมูลผู้ใช้งาน",link:"/account"},
            {label:"ข้อมูลที่อยู่",link:"/account/address"},
            {label:"การตั่งค่าบัญชีผู้ใช้งาน",link:"/account/setting"},
        ]
    },
]