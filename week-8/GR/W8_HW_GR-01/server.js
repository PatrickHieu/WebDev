const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

let onlineUsers = {};

io.on('connection', (socket) => {
    console.log(`Một người dùng đã kết nối: ${socket.id}`);

    socket.on('user_login', (username) => {
        if (onlineUsers[username]) {
            socket.emit('login_error', 'Tên người dùng đã tồn tại.');
            return;
        }

        socket.username = username;
        
        onlineUsers[username] = socket.id;

        console.log(`${username} đã tham gia với ID: ${socket.id}`);

        io.emit('update_user_list', Object.keys(onlineUsers));
    });

    socket.on('private_message', ({ targetUsername, message }) => {
        if (!socket.username) {
            return;
        }

        const targetSocketId = onlineUsers[targetUsername];

        if (targetSocketId) {
            io.to(targetSocketId).emit('new_private_message', {
                from: socket.username, 
                message: message,
            });
            
            socket.emit('new_private_message', {
                from: socket.username,
                message: message,
                target: targetUsername 
            });

        } else {
            socket.emit('user_not_found', `Người dùng ${targetUsername} không online hoặc không tồn tại.`);
        }
    });

    socket.on('disconnect', () => {
        console.log(`Người dùng ${socket.username} đã ngắt kết nối.`);
        
        if (socket.username) {
            delete onlineUsers[socket.username];

            io.emit('update_user_list', Object.keys(onlineUsers));
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server đang chạy trên cổng ${PORT}`);
});