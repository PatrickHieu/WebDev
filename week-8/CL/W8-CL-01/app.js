// File: app.js

// Đảm bảo mã chạy sau khi HTML đã tải xong
document.addEventListener('DOMContentLoaded', () => {
    
    // Lấy phần tử HTML để hiển thị thời gian
    const timeElement = document.getElementById('server-time');

    // Định nghĩa hàm gọi Ajax để lấy thời gian
    async function fetchTime() {
        try {
            // 1. Gọi API /time trên server
            const response = await fetch('/time');
            
            // 2. Kiểm tra xem request có thành công không
            if (!response.ok) {
                throw new Error('Lỗi mạng hoặc server');
            }
            
            // 3. Chuyển đổi phản hồi sang JSON
            const data = await response.json();
            
            // 4. Cập nhật thời gian lên giao diện
            timeElement.textContent = data.serverTime;

        } catch (error) {
            console.error('Không thể lấy thời gian server:', error);
            timeElement.textContent = 'Lỗi';
        }
    }

    // 1. Gọi hàm ngay lần đầu tiên để hiển thị ngay
    fetchTime(); 

    // 2. Sau đó, thiết lập một bộ đếm thời gian
    // để tự động gọi lại hàm fetchTime mỗi 1000ms (1 giây)
    setInterval(fetchTime, 1000);
});