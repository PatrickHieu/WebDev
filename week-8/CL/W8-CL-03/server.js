// 1. Nạp các thư viện cần thiết
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

// 2. Định nghĩa route cơ bản
// Khi người dùng truy cập trang chủ, gửi cho họ file index.html
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// 3. Xử lý logic của Socket.IO (Phần quan trọng nhất)
io.on('connection', (socket) => {
  console.log('Một người dùng vừa kết nối');

  // Lắng nghe sự kiện 'disconnect' (khi người dùng tắt tab)
  socket.on('disconnect', () => {
    console.log('Người dùng đã ngắt kết nối');
  });

  // Lắng nghe sự kiện 'chat message' (khi người dùng gửi tin nhắn)
  socket.on('chat message', (msg) => {
    console.log('Tin nhắn nhận được: ' + msg);
    
    // Gửi tin nhắn này đến TẤT CẢ mọi người đang kết nối
    io.emit('chat message', msg);
  });
});

// 4. Khởi động server
const PORT = 3000;
http.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});