import React from 'react'
import { useParams } from 'react-router-dom'
import { FaWifi, FaLaptopCode, FaHeadset, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaInfoCircle } from 'react-icons/fa'

// IMPORT ẢNH (Sau này Strapi sẽ trả về link ảnh, bạn sẽ không cần import thủ công thế này)
import ImgWifi from "../assets/BLOG/wifi_0.png";
import ImgHPC from "../assets/BLOG/HPC002.jpg";
import ImgSOTAY from "../assets/BLOG/cds_0.png";

const BlogContent_CPN = ({ blogs }) => {
  console.log("BlogContent_CPN")
  console.log(blogs)
  // 1. useParams() là một "máy quét". 
  // Nó nhìn lên thanh địa chỉ (URL), thấy số nào sau chữ /blog/ thì nó bốc số đó về gán vào biến id.
  // Ví dụ: URL là .../blog/2 => biến id sẽ có giá trị là "2" (dạng chữ)
  const { id } = useParams();

  // 2. Đây là "kho hàng" chứa tất cả bài viết của bạn.
  // const blogs = [
  //   {
  //     "id": 1,
  //     "title": "Hướng dẫn sử dụng hệ thống Wifi phòng học nhà E",
  //     "coverimage": ImgWifi,
  //   },
  //   {
  //     "id": 2,
  //     "title": "Hệ thống tính toán hiệu năng cao (HPC)",
  //     "coverimage": ImgHPC,
  //   },
  //   {
  //     "id": 3,
  //     "title": "Sổ tay chuyển đổi số cho sinh viên TDTU",
  //     "coverimage": ImgSOTAY,
  //   },
  // ]
  // // 3. Dòng này là "lọc hàng":
  // // blog => blog.id == id nghĩa là: 
  // // Đi lục trong "kho hàng", tìm xem bài nào có số ID khớp với cái ID mình vừa quét được ở bước 1.
  // // Lưu ý: Dùng dấu == (2 dấu bằng) giúp so sánh được cả khi bên là số 1, bên là chữ "1".
  // let blog = blogs.filter(blog => blog.id == id)
  // // 4. Vì hàm filter luôn trả về một cái DANH SÁCH (dù chỉ tìm được 1 món).
  // // Nên mình phải thêm [0] để bảo máy tính: "Lấy cái món đầu tiên tìm được trong danh sách đó ra dùng".
  // // Bây giờ biến 'blog' (số ít) chính là nội dung của bài viết duy nhất mà bạn muốn xem.
  // blog = blog[0]
  
  // BƯỚC A: Khởi tạo một cái túi rỗng. 
  // Chúng ta dùng 'let' vì biến này sẽ thay đổi giá trị sau khi tìm thấy bài viết.
  let blog = {};

  // BƯỚC B: Kiểm tra "nguồn hàng" (biến blogs truyền từ App.js xuống).
  // Vì việc lấy dữ liệu từ Strapi mất thời gian, nên lúc mới mở web, 'blogs' có thể là null.
  // Dòng 'if(blogs)' có nghĩa là: "Chờ đến khi nào có dữ liệu từ Strapi đổ về thì mới làm tiếp".
  if (blogs) {
    
    // BƯỚC C: Lọc hàng (Filter)
    // 1. blogs.data: Là danh sách tất cả các bài viết Strapi gửi qua.
    // 2. filter: Giống như một cái rây lọc. Nó chạy qua từng bài một.
    // 3. blog => blog.id == id: "Bài nào có cái ID trùng với cái số trên thanh địa chỉ (URL) thì giữ lại".
    let arr = blogs.data.filter(blog => blog.id == id);

    // BƯỚC D: Lấy món đồ ra khỏi khay.
    // Hàm filter luôn trả về một cái mảng (ví dụ: [ {bài viết} ]).
    // arr[0] nghĩa là lấy đúng cái bài viết nằm ở vị trí đầu tiên trong mảng vừa lọc được.
    blog = arr[0];

  } else {
    // Nếu Strapi chưa kịp trả dữ liệu về, ta cứ để cái túi rỗng {} 
    // để tránh việc web bị crash (văng lỗi).
    blog = {};
  }

  // Ghi chú thêm: Sau bước này, biến 'blog' (số ít) đã chứa đầy đủ 
  // thông tin: blogTitle, blogContent, coveringimg... của đúng bài viết đó.

  return (
    <div className='w-full pb-10 bg-[#f9f9f9] relative min-h-screen overflow-hidden'>

      {/* NỀN LƯỚI GRID (Giữ nguyên phong cách công nghệ) */}
      <div className="absolute inset-0 z-0 opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}>
      </div>

      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-100/50 blur-[120px] rounded-full -z-10"></div>

      <div className='w-full pt-10 relative z-10'>
        <div className='max-w-[1240px] mx-auto px-4'>

          {/* CẤU TRÚC GRID: 2 CỘT NỘI DUNG - 1 CỘT SIDEBAR */}
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

            {/* CỘT BÊN TRÁI: FORM BÀI ĐĂNG (GIỮ NGUYÊN) */}
            <div className='lg:col-span-2 space-y-8'>
              {/* Ảnh bìa lấy từ Strapi */}
              <img 
                 src={blog.coverimg ? `http://172.16.17.92:1337${blog.coverimg.url}` : ""} 
                 alt={blog.blogTitle} 
                 className='h-64 md:h-80 w-full object-cover rounded-3xl border-4 border-white shadow-xl' 
              />
              
              <div className='bg-white/40 backdrop-blur-sm p-6 rounded-3xl border border-white/50'>
                {/* Tiêu đề lấy từ Strapi */}
                <h1 className='text-2xl md:text-4xl font-bold text-slate-900'>{blog.blogTitle}</h1>
                
                <div className='pt-5'>
                  {/* Nội dung lấy từ Strapi */}
                  <p className='text-slate-600 leading-relaxed text-justify'>{blog.blogContent}</p>
                </div>
              </div>
            </div>

            {/* CỘT BÊN PHẢI: SIDEBAR HỖ TRỢ (GIỮ NGUYÊN) */}
            <div className='lg:col-span-1'>
              <div className='bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-800 lg:sticky lg:top-10'>

                <div className='flex items-center gap-4 mb-8'>
                  <div className='w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-sky-400/20'>
                    <FaHeadset size={22} />
                  </div>
                  <h3 className='text-xl font-bold tracking-tight'>Trạm Hỗ Trợ IT</h3>
                </div>

                <div className='space-y-5'>
                  {/* Map dữ liệu tĩnh cho Sidebar */}
                  {[
                    { icon: <FaPhoneAlt />, label: 'Hotline nội bộ', val: 'Ext: 400' },
                    { icon: <FaEnvelope />, label: 'Email Ticket', val: 'it-support@tdtu.edu.vn' },
                    { icon: <FaMapMarkerAlt />, label: 'Văn phòng', val: 'Phòng A0404 - Nhà A' }
                  ].map((item, idx) => (
                    <div key={idx} className='group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer'>
                      <span className='text-sky-400 group-hover:scale-110 transition-transform'>{item.icon}</span>
                      <div>
                        <p className='text-[10px] uppercase font-bold text-slate-500 tracking-widest'>{item.label}</p>
                        <p className='font-bold text-sm text-slate-200 mt-0.5'>{item.val}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <button className='w-full bg-gradient-to-r from-sky-500 to-sky-600 text-white font-black py-4 rounded-2xl mt-10 hover:brightness-110 transition-all shadow-xl shadow-sky-500/20 active:scale-95 uppercase tracking-widest text-xs'>
                  Gửi Ticket hỗ trợ
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogContent_CPN