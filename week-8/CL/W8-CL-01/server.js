// File: server.js
const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// 1. API Endpoint: Trả về thời gian server
app.get('/time', (req, res) => {
    const date = new Date();
    
    // Định dạng thời gian theo chuẩn Việt Nam (HH:MM:SS)
    const timeString = date.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    // Trả về dữ liệu JSON
    res.json({
        serverTime: timeString
    });
});

// 2. Phục vụ các file tĩnh (HTML và JS)
// Phục vụ app.js
app.get('/app.js', (req, res) => {
    res.sendFile(path.join(__dirname, 'app.js'));
});

// Phục vụ index.html (trang chủ)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Khởi động server
app.listen(port, () => {
    console.log(`Server đang chạy tại http://localhost:${port}`);
});