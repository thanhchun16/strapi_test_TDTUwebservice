import React from "react";
// Link là thành phần quan trọng nhất để điều hướng mà không load lại trang
import { Link } from "react-router-dom";

// Import hình ảnh minh họa từ thư mục assets
import ImgWifi from "../assets/BLOG/wifi_0.png";
import ImgHPC from "../assets/BLOG/HPC002.jpg";
import ImgSOTAY from "../assets/BLOG/cds_0.png";

const Blogs = ({ blogs }) => {
  // 1. MẢNG DỮ LIỆU: Chứa thông tin các bài viết
  // Mỗi object là một bài blog, có ID riêng để phân biệt khi bấm vào
  const blogs1 = [
    {
      "id": 1,
      "title": "Hướng dẫn sử dụng hệ thống Wifi phòng học nhà E",
      "coverimage": ImgWifi,
    },
    {
      "id": 2,
      "title": "Hệ thống tính toán hiệu năng cao (HPC)",
      "coverimage": ImgHPC,
    },
    {
      "id": 3,
      "title": "Sổ tay chuyển đổi số cho sinh viên TDTU",
      "coverimage": ImgSOTAY,
    },
  ]

  return (
    // Container chính: Căn giữa, giới hạn chiều rộng và tạo khoảng cách trên dưới
    <div className="max-w-6xl mx-auto px-6 py-20">

      {/* Grid: Chia 1 cột trên điện thoại và 3 cột trên màn hình máy tính (md) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* 2. VÒNG LẶP .MAP(): Tự động tạo ra các Card dựa trên mảng blogs bên trên */}
        {blogs.data.map((blog) => (

          /* 3. THẺ LINK: 
             - to: Đường dẫn đích. Phải dùng dấu huyền `` và ${} để truyền ID vào URL.
             - Ví dụ: Bấm bài 1 URL sẽ là /blog/1, bấm bài 2 là /blog/2.
          */
          <Link to={`/blog/${blog.id}`} key={blog.id} className="group">

            {/* 4. KHUNG CARD: 
                - bg-gray-800: Nền tối cho sang trọng.
                - hover:-translate-y-2: Hiệu ứng nhấc nhẹ lên khi di chuột vào.
                - flex-col: Sắp xếp nội dung theo chiều dọc.
            */}
            <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-700 transition-all hover:-translate-y-2 cursor-pointer h-full flex flex-col">

              {/* VÙNG ẢNH:
                  - h-48: Cố định chiều cao để các Card bằng nhau.
                  - object-cover: Đảm bảo ảnh không bị méo.
                  - group-hover:scale-105: Ảnh phóng to nhẹ khi di chuột vào Card.
              */}
              <div className="h-48 overflow-hidden">
                <img
                  src={blog.coverimg ? `http://172.16.17.92:1337${blog.coverimg.url}` : ""}
                  alt={blog.blogTitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* VÙNG NỘI DUNG CHỮ */}
              <div className="p-6 flex-1">
                {/* Tiêu đề bài viết: Đổi màu xanh sky khi di chuột vào */}
                <p className="text-gray-200 group-hover:text-sky-400 font-medium text-sm transition-colors leading-relaxed">
                  {blog.blogTitle}
                </p>

                {/* Nút giả trang trí để tăng tính tương tác */}
                <div className="mt-4 text-sky-500 text-[10px] font-bold uppercase tracking-widest">
                  Đọc ngay →
                </div>
              </div>
            </div>
          </Link>
        ))}

      </div>
    </div>
  );
};

export default Blogs;