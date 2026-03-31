import {useEffect, useState} from 'react'

// Đây là một "Hàm tự chế" (Custom Hook) để đi lấy dữ liệu từ mạng
const useFetcgh = (url) => { 
    // 1. TẠO CÁC "THÙNG CHỨA" TRẠNG THÁI (State)
    const [data, setData] = useState(null);      // Thùng chứa dữ liệu (Lúc đầu trống rỗng - null)
    const [loading, setLoading] = useState(true); // Biến báo "Đang chạy" (Mới vào là true - đang chạy)
    const [error, setError] = useState(null);    // Thùng chứa lỗi (Nếu lỡ mạng hỏng hoặc link sai)

    // 2. useEffect: Tự động chạy ngay khi trang web vừa mở lên
    useEffect(() => {
        // Hàm xử lý việc đi lấy dữ liệu (viết dạng async/await để máy đợi dữ liệu về)
        const fetchData = async () => {
            setLoading(true); // Báo cho giao diện biết: "Đang đi lấy hàng đây, chờ tí!"
            
            try {
                // a. Thực hiện lệnh "gọi điện" lên Server (fetch)
                const res = await fetch(url); 
                
                // b. Chuyển gói hàng nhận được sang dạng mà React đọc được (json)
                const json = await res.json();
                
                // c. Cất gói hàng vào thùng 'data' để mình đem đi dùng
                setData(json);
                
                // d. Lấy được rồi thì báo: "Xong rồi, không cần chờ nữa!"
                setLoading(false); 
            } catch (err) {
                // e. Nếu lỡ "đứt cáp" hoặc Server sập, cất lỗi vào thùng 'error'
                setError(err);
                setLoading(false); // Dù lỗi cũng phải báo là đã chạy xong
            }
        };

        fetchData(); // Kích hoạt cái máy lấy dữ liệu ở trên
    }, [url]); // Nếu cái Link (url) thay đổi, nó sẽ tự động đi lấy lại dữ liệu mới

    // 3. TRẢ KẾT QUẢ: Cho phép các file khác bốc 3 cái thùng này ra xài
    return { data, loading, error };
};

export default useFetcgh