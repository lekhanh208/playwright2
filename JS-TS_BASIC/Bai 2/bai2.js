//Các thông tin lấy trên web đều là dạng String

const tenSanPham = 'Ao So Mi'

//mat khau khong được < 8, và không được lớn hờn 16 kt
const matKhauKhongHopLe = ' 12345'

const viPhamDodai = (matKhauKhongHopLe.length < 8 || matKhauKhongHopLe.length > 16)

console.log(`Do dai mat khai là: ${matKhauKhongHopLe.length}`)

if(viPhamDodai){
    console.log(`Do dai khong du do dai`);
}
console.log(`Do dai cua mat khau là: ${matKhauKhongHopLe.length}`)

//Hàm includes
const tuKhoaTimKiem = 'iphone 17'
const tieuDeSanPhamUI = 'Apple Iphone 17 Pro Max'

const coChuaTuKhoa = tieuDeSanPhamUI.toLowerCase().includes(tuKhoaTimKiem.toLowerCase()) //nhớ để dấu ()
console.log(tieuDeSanPhamUI.toLowerCase())
console.log(tieuDeSanPhamUI.toUpperCase())
console.log(coChuaTuKhoa)

//Khác với selenium thì này dùng includes thay cho contains

const tenNguoiDungUI = ' Nguyen Van A '
const tenNguoiDungMongDoi = 'Nguyen Van A'
const tenDaTrim = tenNguoiDungUI.trim()

console.log(`Ten da trim: ${tenDaTrim}`)
console.log(tenNguoiDungMongDoi.toLowerCase().includes(tenDaTrim.toLowerCase()))

//Replace()
const giaTienThucTeUI = 'Gia niem yet: 1,250.99 USD'

const chuoiDaLamSachPhanGiaNiemYet = giaTienThucTeUI.replace('Gia niem yet: ', "")
const chuoiDaLamSachPhanUSD = chuoiDaLamSachPhanGiaNiemYet.replace('USD', "")
const chuoiDaLamSachDauPhay = chuoiDaLamSachPhanUSD.replace(',', "")
const chuoiDaLamSachBangMotDong = giaTienThucTeUI.replace('Gia niem yet: ', "").replace('USD', "").replace(',', "")

console.log(chuoiDaLamSachPhanGiaNiemYet)
console.log(chuoiDaLamSachPhanUSD)
console.log(chuoiDaLamSachDauPhay)
console.log(chuoiDaLamSachBangMotDong)

const dateString = '2025-12-25'
//format date la dang 2025/12/25
console.log(dateString.replaceAll('-','/'))


//split
const breadCrumbText = 'Trang chu > Dien Thoai > Apple'

const breadCrumbArray = breadCrumbText.split(' > ')
console.log('ARRAY BREADCRUMB ', breadCrumbArray);

console.log(breadCrumbArray.length);

//indexOf()
const tieuDe = 'Automation Testing that thu vi'

const viTri = tieuDe.indexOf('Testing')
console.log(`Tu Testing băt dau tu vi trị: ${viTri}`)

//Trong JS tất cả vị trí bắt đầu từ 0
 const urlHienTai = 'https://example.com/login?status=success'
 const ketQuaTimKiem = urlHienTai.indexOf('error')

console.log(`Ket qua của indexOf ${ketQuaTimKiem}`)

if (ketQuaTimKiem === -1){
    console.log('URL KO CHUA THAM SO LOI, DANG NHAP THANH CONG')
}else{
    console.log('DANG NHAP THAT BAI')}

//Slice: cắt chuỗi -> nhận 2 đối số, vị trí bắt đầu và kết thúc => giống substring bên selenium
const urlTrangThanhCong = 'https://example.com/order-success?id=ORD-123456-2025&status=paid'

const viTriBatDau = urlTrangThanhCong.indexOf('id=') + 3 //để bỏ qua 3 ký tự id=
const viTriKetThuc = urlTrangThanhCong.indexOf('&')

const maDonHang = urlTrangThanhCong.slice(viTriBatDau, viTriKetThuc)

console.log(`Ma don hang nhan duoc la ${maDonHang}`)

//Math.floor
console.log(Math.floor(4.99)) //4
console.log(Math.floor(4.01)) //4

//Math.ceil
console.log(Math.ceil(4.99)) //5
console.log(Math.ceil(4.01)) //5

//Neeus thap phan >=.5 
//Lam theo quy tac thong thuong
console.log(Math.round(4.99)) //5
console.log(Math.round(4.01)) //4


//random trong JS trar ve so thap phan ngau nhien 0 <= so ngau nhien < 1
//tao so nguyen 0 > Max
//console.log(Math.random() * (max + 1))

//tao ra so nggau nhien tu 0 > 100
//Math.random() => tra ve so 0 <= so ngau nhien < 1
const soNgauNhien = Math.floor(Math.random() * 101)

console.log(`so ngau nhien ${soNgauNhien}`)

//CT tao so nguyen tu Min -> Max
//tao so nguyen gioi han tu so 50>100
//Math.floor(Math.random() * (max-min +1) + min}})

//timf 1 so tu 50-55: gom 50, 51, ...
// -> tim do rong => 55-50 = 5 + 1 = 6
//Math.random().dorong => o => 5.9999
//lasay phan thap phan => o, 1, 2, 3, ,4 ,5
// 0+ 50 = 50
// 1 + 50 = 51

const tamTinhTextUI = 'tam tinh: 1,250,500.75 VND'
const tongCongTextUI = 'Tong cong (da giam): 1,125,450.75 VND'

//YC: so che 2 chuoi tren thanh 1250500.75 va 112545075

console.log(tamTinhTextUI.replace('tam tinh: ',"").replace(' VND',""))

console.log(tongCongTextUI.replace('Tong cong (da giam): ',"").replace(' VND',"").replaceAll(',',"").replaceAll('.',""))


// dung Math.random de tao user ngau nhien dang tester_ + 4 chu so ngau nhien (vi du tester_8212)

const min = 1000
const max = 9999

const soNgauNhien2 = Math.floor(Math.random() * (max - min + 1) + min) 

console.log(`tester_${soNgauNhien2}`)

console.log(Math.random())

//A/B testing
//Neu userId chan thi vao giao dien B, userID le thi giao dien A
const userIdChan = 84322
const userIdLe = 84321

const soDu = userIdChan % 2 //chia 2 lay so du 
if(soDu === 0){
    console.log(`Giao dien B`)
} else {
    console.log(`Giao dien A`)
}

const str1 = 'Xin '
const str2 = 'Chao'
const greeting = str1.concat(str2)
console.log(greeting)

const sluongKeo = 5
const sluongBanh = 5

console.log(`Tong so: ${sluongBanh + sluongKeo}, type of: ${typeof(sluongBanh+sluongKeo)}`)

const dongGiaText = 25000
const phiShip = "10000"

console.log(`Tong tien ${dongGiaText * phiShip}, type of: ${typeof(dongGiaText * phiShip)}`)

//parseInt() => doc chuoi roi lay ra so Int dau tien
const soLuongText = "15 san 30 pham"

console.log(parseInt(soLuongText))

//parseFloat() => lay so thap phan dau tien

const giaTienText = "$299.99 USD"
const giaTien = giaTienText.replace('$', "")
console.log(parseFloat(giaTien))

//Number: check trong chuoi này la number thi trả ra number luon
const tongTienText = 'Tong thanh toan: 2,540,000.50 VND'
const chuoiDaLamSach = tongTienText.replace('Tong thanh toan: ', '').replace(' VND', '').replaceAll(',','')
const chuoiNumber = Number(chuoiDaLamSach)
console.log(chuoiDaLamSach)
console.log(chuoiNumber)

//b1: lay du lieu tu UI (Luon 100% la dang String)
//b2: so che dư liệu bằng các phương thức chuỗi
//b3: ép kiểu bằng công cụ pp thích hợp
//b4: thực hiện tính toán từ b3

//NAN => ép kiểu thất bại
//=> thưc hiện phép toán bất khả thi => vô nghĩa

let ketQuaTinhToan = parseInt('abc')
console.log(ketQuaTinhToan)
console.log(Number.isNaN(ketQuaTinhToan))
console.log(Number.isNaN('Hello'))

const tonKhoText1 = 'Ton kho: 25'
const tonKhoText2 = 'Ton kho: het hang'

function kiemTraVaHanhDong (inputText){
    console.log(`Dang xu ly chuoi ${inputText}`)

    //b2, 3: so che và ep kieu
    const chuoiSo = inputText.replace('Ton kho: ', '')
    const soLuong = parseInt(chuoiSo)

    //b4
    if(Number.isNaN(soLuong)){
        console.log('San pham het hàng, bo qua hanh dong them vao gio hang');
    } else{
        console.log(`so luong hang con là ${soLuong}`)
        if(soLuong > 0){
            console.log('Thuc hiện hành động thêm vào giỏ hàng')
        }
    }
}
console.log('Kich ban1: con hang');
kiemTraVaHanhDong(tonKhoText1)

console.log('Kich ban2: het hang');
kiemTraVaHanhDong(tonKhoText2)

let attempts = 0
const MAX_ATTEMPTS = 3;

function performClickWithRetry(){
    attempts++
    console.log(`Bat day thuc hien click, lan thu: ${attempts}`);

    const isSuccess = false

    if(!isSuccess){
        if(attempts >= MAX_ATTEMPTS){
            console.error(`Da thu ${attempts} va van that bai, Dung lai`)
        } else{
            console.log(`-> click thất bạn, số lần đã thử ${attempts}`)
        }
    }
}

performClickWithRetry()

performClickWithRetry()

performClickWithRetry()

performClickWithRetry()

//so sánh: 
// ==: so sánh lỏng lẻo, so sánh về mặt hình thức thôi, không quan trọng kiểu
const giaTriTuUI = '10'
const giaTriTuDb = 10
const soSanhGiaTriLongLeo = giaTriTuUI != giaTriTuDb;
console.log(soSanhGiaTriLongLeo)

// ===: so sánh chặt chẽ , xem cả kiểu dữ liệu

const soSanhGiaTriChatChe = giaTriTuUI === giaTriTuDb;
console.log(soSanhGiaTriChatChe)
//=> nếu so sánh thì nên dùng === 

const nutDangNhapIsVisible = true
const nutDangNhapIsEnabled = true
const coTheClickDangNhap = nutDangNhapIsEnabled && nutDangNhapIsVisible

if(coTheClickDangNhap){
    console.log('PASS DIEU KIEN')
} else{
    console.log('FAIL DIEU KIEN')
}

const thongBaoThucTeUI = 'Cam on ban da mua hang1'

const laThongHopLe = (thongBaoThucTeUI === 'Cam on ban da mua hang') || (thongBaoThucTeUI ==='Dat hang thanh cong')

if(laThongHopLe){

    console.log('TEST PASED');
    
}else{

    console.log('TEST FAIL');
    
}

let spinnerIsVisile = false
//thang spinner = true -> co nghia la no visible la bien mat o tren web
// thang spinner = fase => co nghia la no dang o tren web 
//cac action tiep theo de chac chan hoac cap nhat lai bien spinnerIsVisile

if(!spinnerIsVisile){
    console.log('SPINNER DA BIEN MAT. CO THE THUC HIEN BUOC TIEP THEO');
    ///page.fill('')
}else{
    console.log('Van CON SPINNER');
    
}

const tongTienDonHang = 6000
const laThanhVienVip = true
const coMaGiamGiaDacBiet = false
let duocGiamGia = (laThanhVienVip && tongTienDonHang > 5000) || coMaGiamGiaDacBiet

console.log(duocGiamGia)
