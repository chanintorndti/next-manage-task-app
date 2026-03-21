"use client"; 

import Image from 'next/image'
import imgtask from '@/assets/images/imgtask.png'
import FooterSau from '@/components/FooterSau';
import {useState} from 'react'
import Swal from 'sweetalert2'
import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter();

  const [secureCode, setSecureCode] = useState('');

  const handleAccessClick = () =>{
    // Validate UI
    if(secureCode === ''){
      Swal.fire({
        icon: 'warning',
        title: 'คำเตือน',
        text: 'กรุณากรอก Secure Code',
        confirmButtonText: 'ตกลง',
      })

      return; //ออกจาการทำงานเลยจะได้ไม่ต้องทำอะไรต่อ
    }

    // ตรวจสอบ Secure code ว่าเป็น sauiot หรือไม่ แล้วเปิดไปหน้า /alltask
    if(secureCode.toLowerCase() === 'sauiot'){
      router.push('/alltask')
    }else{
      Swal.fire({
        icon: 'warning',
        title: 'คำเตือน',
        text: 'Secure Code ไม่ถูกต้อง กรุณากรอกใหม่',
        confirmButtonText: 'ตกลง',
      })
    }
   }

  return (
    <>
      <div className='w-2/4 mx-auto mt-20 flex flex-col 
                      items-center border border-gray-100
                      rounded-lg shadow-xl p-10'>

        <Image src={imgtask} alt="imgtask" 
                width={150} height={150}/>
        
        <h1 className='text-2xl'>
          Manage Task App
        </h1>

        <input type="text" placeholder='secure code'
                value={secureCode}
                onChange={(e) => setSecureCode(e.target.value)}
                className='border border-gray-300 w-1/2
                           rounded-lg p-2 mt-5 text-center'/>

        <button  onClick={handleAccessClick}
                 className='mt-5 bg-blue-600 w-1/2 
                           cursor-pointer hover:bg-blue-800
                           p-2 text-white rounded-lg'>
          เข้าใช้งาน
        </button>
      </div>

      <FooterSau />
    </>
  );
}