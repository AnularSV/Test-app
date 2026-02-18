"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // จำลอง Logic การเข้าสู่ระบบจริง
    if (username === "admin" && password === "1234") {
      setMessage({ text: "เข้าสู่ระบบสำเร็จ! กำลังเปลี่ยนหน้า...", type: "success" });
      setTimeout(() => alert("ยินดีต้อนรับคุณ " + username), 500);
    } else {
      setMessage({ text: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง", type: "error" });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-blue-50 font-sans p-4">
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Login</h1>
          <p className="text-gray-500 mt-2">กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบ</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">ชื่อผู้ใช้</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              placeholder="Username"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">รหัสผ่าน</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg rounded-xl shadow-md transition-all active:scale-95"
          >
            เข้าสู่ระบบ
          </Button>
        </form>

        {message.text && (
          <p className={`mt-4 text-center text-sm font-medium ${message.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
            {message.text}
          </p>
        )}

        <div className="mt-6 text-center text-sm text-gray-400">
          © 2026 Your App - Blue Theme
        </div>
      </main>
    </div>
  );
}