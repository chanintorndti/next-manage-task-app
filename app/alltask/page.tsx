"use client";

import Image from "next/image";
import imgtask from "@/assets/images/imgtask.png";
import Link from "next/link";
import { useState, useEffect } from "react";
import { supabase } from "@/services/supabaseClient";
import Swal from "sweetalert2";
import FooterSau from "@/components/FooterSau";

//สร้างประเภทข้อมูลที่ล้อกับตารางที่จะทำงานด้วย
type Task = {
  id: string;
  created_at: string;
  title: string;
  detail: string;
  image_url: string;
  is_completed: boolean;
  update_at: string;
};

export default function Page() {
  //สร้าง state เพื่อเก็บข้อมูลที่ดึงมาจาก supabase เพื่อนำมาใช้กับ page นี้
  const [tasks, setTasks] = useState<Task[]>([]);

  //ดึงข้อมูลมาจาก supabase ตอนที่หน้าจอเปิดขึ้นมา
  useEffect(() => {
    //ฟังก์ชันดึงข้อมูล
    const fetchTasks = async () => {
      const { data, error } = await supabase
        .from("task_tb")
        // .select('*')
        .select(
          "id, created_at, title, detail, image_url, is_completed, update_at",
        );
      //ตรวจสอบ error ก่อน
      if (error) {
        Swal.fire({
          icon: "warning",
          title: "คําเตือน",
          text: "พบปัญหาในการดึงข้อมูลมาแสดง กรุณาลองใหม่อีกครั้ง",
          confirmButtonText: "ตกลง",
        });
        console.log(error.message);
        return;
      }
      //กรณีไม่มี error เอาข้อมูลกำหนดให้กับ state -> tasks
      if (data) setTasks(data as Task[]);
    };

    //เรียกใช้ฟังก์ชันดึงข้อมูล
    fetchTasks();
  }, []);

  //ฟังก์ชันลบงาน
  const handleDeleteClick = async (id: string, image_url: string) => {
    //แสดง popup ยืนยันการลบ
    const result = await Swal.fire({
      icon: "question",
      title: "ยืนยัน",
      text: "คุณต้องการลบงานนี้หรือไม่",
      confirmButtonText: "ตกลง",
      showCancelButton: true,
      cancelButtonText: "ยกเลิก",
    });

    //ตรวจสอบยืนยันการลบ
    if (result.isConfirmed) {
      //ลบงานออกจาก table
      const { error } = await supabase.from("task_tb").delete().eq("id", id);

      //ตรวจสอบ error ตอนลบว่าพบปัญหาหรือไม่
      if (error) {
        Swal.fire({
          icon: "warning",
          title: "คําเตือน",
          text: "พบปัญหาในการลบข้อมูล กรุณาลองใหม่อีกครั้ง",
          confirmButtonText: "ตกลง",
        });
        return;
      }

      //ลบรูปออกจาก storage
      const { error: errorDeleteImage } = await supabase.storage
        .from("task_bk")
        .remove([
          image_url.split("/").pop() as string,
        ]);

      //อัปเดจแถวในตาราง
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  return (
    <>
      <div
        className="w-3/4 mx-auto mt-20 flex flex-col 
                      items-center border border-gray-100
                      rounded-lg shadow-xl p-10"
      >
        {/* ส่วนของหัวเพจ */}
        <Image src={imgtask} alt="imgtask" width={75} height={75} />
        <h1 className="text-xl">Manage Task App</h1>
        <h1 className="text-lg">งานทั้งหมด</h1>

        {/* ส่วนของปุ่ม เพิ่มงาน */}
        <div className="w-full flex justify-end mt-5 mb-5">
          <Link
            href={"/addtask"}
            className="px-3 py-2 bg-blue-500 text-white rounded"
          >
            เพิ่มงาน
          </Link>
        </div>

        {/* ส่วนของตารางที่จะนำข้อมูลมาแสดง */}
        <table className="w-full border border-gray-500 text-sm">
          <thead>
            <tr className="bg-gray-300">
              <th className="border border-gray-500 p-2">รูป</th>
              <th className="border border-gray-500 p-2">ชื่องาน</th>
              <th className="border border-gray-500 p-2">รายละเอียดงาน</th>
              <th className="border border-gray-500 p-2">สถานะงาน</th>
              <th className="border border-gray-500 p-2">วันที่เพิ่ม</th>
              <th className="border border-gray-500 p-2">วันที่แก้ไข</th>
              <th className="border border-gray-500 p-2">UPDATE/DEL</th>
            </tr>
          </thead>
          <tbody>
            {/* เอาข้อมูลใน state->tasks มาแสดง */}
            {tasks.map((item) => (
              <tr key={item.id}>
                <td className="border border-gray-500 p-2">
                  <Image
                    src={item.image_url}
                    alt="รูปงาน"
                    width={100}
                    height={100}
                    className="mx-auto"
                  />
                </td>
                <td className="border border-gray-500 p-2">{item.title}</td>
                <td className="border border-gray-500 p-2">{item.detail}</td>
                <td className="border border-gray-500 p-2 text-center">
                  {item.is_completed == true ? "เสร็จสิ้น" : "ยังไม่เสร็จสิ้น"}
                </td>
                <td className="border border-gray-500 p-2 text-center">
                  {new Date(item.created_at).toLocaleString()}
                </td>
                <td className="border border-gray-500 p-2 text-center">
                  {new Date(item.update_at).toLocaleString()}
                </td>
                <td className="border border-gray-500 p-2 text-center">
                  <Link
                    href={"/edittask/" + item.id}
                    className="text-green-500"
                  >
                    แก้ไข
                  </Link>
                  {"  "}|{"  "}
                  <button
                    className="cursor-pointer text-red-500"
                    onClick={() => handleDeleteClick(item.id, item.image_url)}
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* <FooterSau /> */}
      <FooterSau />
    </>
  );
}
