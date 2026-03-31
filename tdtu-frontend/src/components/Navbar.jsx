import React, { useState } from 'react';
// Nhớ kiểm tra đúng tên file logo bạn đã tải lên nhé
import LogoTDTU from "../assets/logo-tdt-120_0.png";

const Navbar = () => {
  // Công tắc Đóng/Mở Menu (false = đóng, true = mở)
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 text-white shadow-[0_15px_30px_rgba(0,0,0,0.6)] border-b border-gray-700/50 sticky top-0 z-50">

      {/* 1. KHUNG CHỨA CHÍNH */}
      <div className="container mx-auto flex justify-between items-center p-4 max-w-6xl px-12">

        {/* LOGO & TÊN DỊCH VỤ */}
        <div className="flex items-center gap-3">
          <img src={LogoTDTU} alt="Logo TDTU" className="h-10 w-auto" />
          <div className="text-2xl font-black text-white tracking-tighter">
            Dịch vụ IT<span className="text-sky-400">.</span>
          </div>
        </div>

        {/* 2. MENU DÀNH CHO MÁY TÍNH (Hiện trên màn hình lớn) */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#" className="text-gray-200 hover:text-sky-400 transition-all text-sm font-medium">Home</a>
          <a href="#" className="text-gray-200 hover:text-sky-400 transition-all text-sm font-medium">About</a>
          <a href="#" className="px-5 py-1.5 bg-white text-gray-900 rounded-full font-bold text-sm hover:bg-gray-200 transition-all shadow-lg">
            Contact
          </a>
        </div>

        {/* 3. NÚT BẤM CHO ĐIỆN THOẠI (Hamburger) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          // 1. Thêm 'bg-transparent' để chắc chắn không có nền màu
          className="md:hidden focus:outline-none p-2 bg-transparent rounded-lg transition-colors"
          // 2. Ép kiểu trực tiếp vào style của Button
          style={{ backgroundColor: 'transparent', border: 'none' }}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            // 3. Ép màu trắng vào stroke của SVG
            style={{ stroke: 'white' }}
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </div>

      {/* 4. MENU TRƯỢT CHO ĐIỆN THOẠI (Phần làm mượt đây!) */}
      {/* - transition-all duration-500: Trượt trong 0.5 giây cho "nghệ"
          - ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}: 
            Nếu mở thì cao lên và hiện rõ, nếu đóng thì xẹp về 0 và tàng hình
      */}
      <div className={`md:hidden bg-gray-800/95 backdrop-blur-md border-t border-gray-700 transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col gap-5 p-6 px-12">
          <a href="#" className="text-sky-400 font-bold text-lg">Home</a>
          <a href="#" className="text-white hover:text-sky-400 transition-colors text-lg">About</a>
          <a href="#" className="bg-white text-gray-900 px-4 py-3 rounded-xl text-center font-bold shadow-md active:scale-95 transition-transform">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;