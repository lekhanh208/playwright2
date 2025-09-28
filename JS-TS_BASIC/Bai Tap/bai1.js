//Khai báo một hằng số (const) tên targetURL để lưu địa chỉ trang web cần test, ví dụ: "https://anhtester.com/".
const targetURL = 'https://anhtester.com/'
//Khai báo một biến (let) tên defaultTimeout để lưu thời gian chờ tối đa, gán giá trị là 5000 (kiểu number).
let defaultTimeout = 5000
//Khai báo một biến (let) tên isHeadlessMode để xác định có chạy trình duyệt ở chế độ ẩn danh không, gán giá trị là true (kiểu boolean).
let isHeadlessMode = true
//Dùng console.log và template literals (dấu ` `) để in ra một báo cáo cấu hình rõ ràng.
console.log(`Địa chỉ trang web cần test: ${targetURL}`)
console.log(`Lưu thời gian chờ tối đa: ${defaultTimeout}`)
console.log(`Trình duyệt ở chế độ ẩn danh không: ${isHeadlessMode}`)