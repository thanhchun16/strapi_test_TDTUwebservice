import React from "react";

const Hero = () => {
  return (
    // 1. Khung nền lớn: full chiều rộng, nền đen (hoặc slate-950 để hợp tông dark mode bạn đang dùng)
    // py-36: Padding trên dưới rất lớn để tạo sự thông thoáng, trang trọng.
    <div className="w-full bg-slate-950 text-white py-36 px-6">
      
      {/* 2. Container căn giữa: giới hạn độ rộng tối đa để chữ không bị tràn lan trên màn hình lớn */}
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* 3. Tiêu đề chính (Heading): Chữ cực lớn, đậm, khoảng cách dòng hẹp (leading-tight) */}
        {/* md:text-7xl: Trên máy tính chữ sẽ to đùng (72px), trên điện thoại (text-5xl) nhỏ hơn chút */}
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
          Department of Computing and Computer Services <br />
          <span className="text-sky-500">DCCS</span>
        </h1>

        {/* 4. Đoạn văn miêu tả (Sub-heading): Chữ màu xám nhạt, kích thước vừa phải, dễ đọc */}
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
          Cung cấp nội dung giải pháp công nghệ số toàn diện cho giáo dục hiện đại.
        </p>

        {/* 5. Nhóm nút bấm (Call to Action): Dùng Flexbox để căn giữa 2 nút */}
        <div className="flex flex-col sm:flex-row gap-4">
          
          {/* Nút CHÍNH (Chứa hành động quan trọng nhất): Nền trắng, chữ đen, bo góc full */}
          <button className="bg-white text-black px-10 py-3.5 rounded-full font-semibold text-lg hover:bg-gray-200 transition-all shadow-lg shadow-white/10">
            Bắt đầu ngay
          </button>

          {/* Nút PHỤ (Hành động tìm hiểu thêm): Nền trong suốt, viền xám, bo góc full */}
          <button className="bg-transparent border border-gray-700 text-white px-10 py-3.5 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all hover:border-gray-600">
            Tìm hiểu thêm →
          </button>
        </div>

      </div>
    </div>
  );
};

export default Hero;