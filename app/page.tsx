import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 font-sans text-white overflow-hidden relative">

      {/* เอฟเฟกต์แสงฟุ้งด้านหลัง (Glow Effect) เหมือนในรูปตัวอย่าง */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <main className="flex min-h-[600px] w-full max-w-4xl flex-col items-center justify-center px-16 z-10 text-center">

        {/* ส่วนแสดงรูปภาพ (ตัวอย่างใช้รูปจาก Unsplash หากมีรูปตัวเองให้เปลี่ยน path ใน src) */}
        <div className="relative w-32 h-32 mb-8 rounded-full overflow-hidden border-2 border-zinc-700">
          <Image
            src="/profile.jpg"  // ใส่ชื่อไฟล์ที่คุณนำไปวางในโฟลเดอร์ public
            alt="Profile Picture"
            fill
            className="object-cover"
          />
        </div>

        {/* ส่วนแสดงข้อความหลัก */}
        <div className="space-y-4 mb-10">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            นาย ชื่อ-สุขวัฒน์ นามสกุล-นวลทวี
          </h1>
          <p className="text-xl text-zinc-400 font-light">
            รหัสนักศึกษา: 6610122115045
          </p>

          <div className="flex flex-col gap-1 mt-6">
            <span className="text-zinc-300 text-lg">คณะวิทยาศาสตร์และเทคโนโลยี / สาขาวิชาวิทยาการคอมพิวเตอร์</span>
            <span className="text-blue-400 font-medium tracking-widest uppercase text-sm">
              มหาวิทยาลัยราชภัฏพระนคร
            </span>
          </div>
        </div>

        {/* ปุ่มกดตามสไตล์ในรูป */}
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-full px-8 py-6 border-zinc-700 hover:bg-zinc-800 text-white">
            Open App ↗
          </Button>
          <Button className="rounded-full px-8 py-6 bg-white text-black hover:bg-zinc-200">
            Discover More
          </Button>
        </div>

      </main>

      {/* ตกแต่งด้านล่างเหมือนในรูป */}
      <div className="absolute bottom-10 w-full flex justify-center gap-12 opacity-30 grayscale invert">
        <span className="font-bold">PNRU</span>
        <span className="font-bold">Education</span>
        <span className="font-bold">Innovation</span>
      </div>
    </div>
  );
}