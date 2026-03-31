import React from "react";
import { FaPhoneAlt, FaEnvelope, FaGlobe, FaFacebook, FaYoutube } from "react-icons/fa";
// 1. Import logo từ đường dẫn bạn cung cấp
import LogoTDT from "../assets/logo-tdt-120_0.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* CỘT 1: GIỚI THIỆU */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {/* 2. Thay chữ TDT bằng thẻ img, thiết lập h-8 (khoảng 32px) để vừa tầm mắt */}
              <img 
                src={LogoTDT} 
                alt="TDTU Logo" 
                className="h-10 w-auto object-contain brightness-110" 
              />
              <h2 className="text-white text-xl font-bold tracking-tight">
                Dịch vụ IT
              </h2>
            </div>
            <p className="text-sm leading-relaxed">
              Cung cấp các giải pháp và hướng dẫn công nghệ thông tin phục vụ nhu cầu giảng dạy, học tập và làm việc tại Đại học Tôn Đức Thắng.
            </p>
          </div>

          {/* CỘT 2: LIÊN HỆ (Yêu cầu dịch vụ) */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm">Yêu cầu dịch vụ</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1 text-sky-500" />
                <div>
                  <p>Số nội bộ: 400</p>
                  <p>Số ngoài: (028) 377 550 56</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-sky-500" />
                <p>it-support@tdtu.edu.vn</p>
              </li>
            </ul>
          </div>

          {/* CỘT 3: LIÊN KẾT & MẠNG XÃ HỘI */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm">Liên kết</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sky-600 hover:text-white transition-all">
                <FaFacebook />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                <FaYoutube />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all">
                <FaGlobe />
              </a>
            </div>
            <p className="text-xs">Phòng điện toán máy tính - A0404</p>
          </div>

        </div>

        {/* DÒNG BẢN QUYỀN DƯỚI CÙNG */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs">
          <p>© {new Date().getFullYear()} Ton Duc Thang University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;