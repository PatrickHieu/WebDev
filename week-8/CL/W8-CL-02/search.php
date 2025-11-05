<?php
// Thiết lập header để báo cho trình duyệt biết đây là file JSON
header('Content-Type: application/json');

// --- CƠ SỞ DỮ LIỆU (Mảng PHP) ---
$data = [
    "Apple" (Táo),
    "Apricot" (Mơ),
    "Avocado" (Bơ),
    "Banana" (Chuối),
    "Blackberry" (Mâm xôi đen),
    "Blueberry" (Việt quất),
    "Cherry" (Anh đào),
    "Coconut" (Dừa),
    "Cranberry" (Nam việt quất),
    "Date" (Chà là),
    "Dragonfruit" (Thanh long),
    "Durian" (Sầu riêng),
    "Fig" (Sung),
    "Grape" (Nho),
    "Guava" (Ổi),
    "Jackfruit" (Mít),
    "Kiwi",
    "Lemon" (Chanh vàng),
    "Lime" (Chanh xanh),
    "Lychee" (Vải),
    "Mango" (Xoài),
    "Mangosteen" (Măng cụt),
    "Orange" (Cam),
    "Papaya" (Đu đủ),
    "Passionfruit" (Chanh dây),
    "Peach" (Đào),
    "Pear" (Lê),
    "Pineapple" (Dứa),
    "Plum" (Mận),
    "Pomegranate" (Lựu),
    "Rambutan" (Chôm chôm),
    "Raspberry" (Phúc bồn tử),
    "Strawberry" (Dâu tây),
    "Watermelon" (Dưa hấu)
];
// ------------------------------


// Mảng để lưu kết quả
$results = [];

// 1. Lấy từ khóa tìm kiếm từ Ajax (thông qua tham số 'q' trên URL)
// Sử dụng '??' để đặt giá trị mặc định là rỗng nếu 'q' không tồn tại
$query = $_GET['q'] ?? '';

// 2. Chỉ tìm kiếm nếu $query không rỗng
if (!empty($query)) {
    // Chuyển $query sang chữ thường để tìm kiếm không phân biệt hoa/thường
    $query = strtolower($query);

    // Lặp qua mảng dữ liệu
    foreach ($data as $item) {
        // Chuyển $item sang chữ thường
        $itemLower = strtolower($item);
        
        // Sử dụng strpos() để kiểm tra xem $query có nằm trong $item không
        // (strpos trả về vị trí của chuỗi, hoặc false nếu không tìm thấy)
        if (strpos($itemLower, $query) !== false) {
            // Nếu tìm thấy, thêm $item (bản gốc) vào mảng kết quả
            $results[] = $item;
        }
    }
}

// 3. Trả mảng kết quả về cho JavaScript dưới dạng JSON
// json_encode() sẽ chuyển mảng PHP thành một chuỗi JSON
echo json_encode($results);
?>