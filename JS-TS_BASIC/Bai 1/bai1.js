
let teacherName
//let là từ khóa khai báo biến
teacherName = 'abc'

console.log(teacherName)

let diemSo = 8
console.log(diemSo)

//khai báo hằng số
const soPi = 3.14
console.log(soPi)

//không thể khai báo lại do nó là hằng số
// soPi = 3.15
// console.log(soPi)

//In biến ra màn hình. biến thể console.log
//cách 1
const tenTestCase = 'TC01 - Login'
const trangThai = 'Passed'
const thoiGianChay = 3500

//kết hợp cả 3 nối chuỗi
console.log('Test case ' + tenTestCase + ' -Status ' + trangThai + ' -Duration ' + thoiGianChay)
//nhược điểm phải cách thủ công

//Cách 2: dùng dấu ,

const tenTestCase2 = 'TC02 - LogOut'
const trangThai2 = 'Failed'

console.log('Test case:' , tenTestCase2 , '-Status' , trangThai2 , '-Duration' + thoiGianChay)
//Ưu điểm: Nó tự động cách

//Cách 3: dùng dấu ` vs $, nên có thể dùng công thức bên trong
const tenTestCase3 = 'TC03 - Registration'
const thoiGianChay3 = 3500
console.log(`Test case: ${tenTestCase3} - Duration: ${thoiGianChay3 * 2}`)

//Bài tập: mua ai cái áo, mỗi cái giá 25k, thuế VAT là 10%, Tổng số tiền phải trả
const giaAo = 25000
let soAo = 2
let tongTienHang = giaAo * soAo

const thue = 0.1
let tongTien = tongTienHang + tongTienHang*thue
console.log(`Total amount of money to pay: ${tongTien} VND`)

//Khai báo trực tiếp
//quy tắc ko đc: bắt đầu bằng số, dùng dấu cách
//Dùng chuấn mực, viết thường chữ đầu, viết hoa số tiếp theo
//It khi dùng dấu gạch dưới

let tenKhach = 1

//Không dùng các từ khóa có sẵn như: let, const, if else
//Phân biệt cả viết thường và hoa

//Bài 2: các loại dữ liệu
//1. String

let loiChao = 'Xin chao buoi sang'
const tensSach = 'Lap trinh JS'

console.log(typeof(loiChao))
const userName = 'automation@gmail.com'
let id = 1
const productSlector = `h2:has-id("${id})`


//2. Number

let tuoi = 30
console.log(typeof(tuoi))


//3. Boolean

let datTotNghiep = true
let rotTotNghiep = false

let elementVisible = true
if(elementVisible){
    console.log('Test Passed')
} else {
    console.log('Test Failed')
}

//4. Underfined
//được khai báo nhưng chưa được khai báo giá trị

let diachi

console.log(diachi)

let age
console.log(age)
if(age == undefined){
    console.log('dau dung la undefined')
}


//5. null
//Biểu thị là rỗng, mình tự khai báo nó null 1 cách có chủ đích
//dùng cho việc mình xác định nó có hay không
let km = null
console.log(typeof(km))
//Nó hiển thị là object

if(km == null){
    console.log('không có khuyến mãi')
}
