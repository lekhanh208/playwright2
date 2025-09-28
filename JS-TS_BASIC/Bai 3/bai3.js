//if else

const tenNguoiDungIsVisible = true
if(tenNguoiDungIsVisible){
    console.log('DANG NHAP THANH CONG')
}else{
    console.log('DANG NHAP THAT BAI')
}

//else if

const trangThaiDonHang = 'Dang giao hang'

console.log(`KIEM TRA TRANG THAI DON HANG `, trangThaiDonHang)
if(trangThaiDonHang === 'Dang xu ly'){
    console.log('KIEM TRA NUT HUY DON HANG PHAI DUOC HIEN THI')
}else if(trangThaiDonHang === 'Dang giao hang'){
    console.log('KIEM TRA NUT THEO DOI DON HANG PHAI DUOC HIEN THI')
}else if(trangThaiDonHang === 'Da giao hang'){
    console.log('NUT DANH GIA SAN PHAM CAN HIEN THI')
}else{
    console.log(`TRANG THAI DON HANG LA ${trangThaiDonHang} . ko can kiem tra`)
}

//cu pháp toán tử 3 ngôi
//điều kiện ? giá trị nếu đúng : giá trị nếu sai

const isLoggedIn = true
if(isLoggedIn){
    message = 'User is currently logged in'
} else{
    message = 'User is logged out'
}
console.log(message);

const message2 = isLoggedIn ? 'User is currently logged in' : 'User is logged out'
console.log(message2)

const oderStatus = 'Pending'

let iconColor;
if (oderStatus == 'Success'){
    iconColor = 'Green'
}else if(oderStatus == 'Pending'){
    iconColor = 'Orange'
}else{
    iconColor = 'Red'
}

console.log(iconColor);
//Không nên dùng kiểu này
const iconColor2 = oderStatus === 'Success' ?  'Green' : //if
                    oderStatus === 'Pending' ? 'Orange' : //else if
                    'Red' //else
console.log(iconColor2);

const userRole = 'mode'
const canDeletePost = userRole === 'admin' ? true : userRole === 'mode' ? true : false  

let canDeletePost2;
if(userRole === 'admin' || userRole === 'mode'){
    canDeletePost2 = true
}else{
    canDeletePost2 = false
}
console.log(canDeletePost2)

//switch case
// switch(biến cần kiểm tra){
// case GiaTri1: 
    //code thực thi
    // break;
// case GiaTri2: 
    //code thực thi
    // break;
//....
// default:
// code thực thi không có case nào khớp
//}

//Thường sử dụng để kiểm tra biến duy nhất với nhiều giá trị khả thi

const env = 'dev'

let baseURL;
let userName;
let passWord;

switch(env){
    case 'dev':
        baseURL = 'dev.ex.com'
        userName = 'dev-user'
        passWord = 'dev-pass'

    case 'staging':
        baseURL = 'stg.ex.com'
        userName = 'stg-user'
        passWord = 'stg-pass'
    default:
        console.log('Moi truong not found')    

        //nếu ko có break thì nó chạy tới default luôn nên in luôn ra default
}

console.log(baseURL, userName, passWord)

//truthy và falsy
//toán tử logic: || &&
let userName1 = null;

const userToDisplay = userName1 || 'Guest' //kiểm tra userName có giá trị gì, null thì trả về còn lại

console.log(userToDisplay);

let userNameInput = ''
const UserNameInput = userNameInput || 'Default' //rỗng thì cũng check giá trị còn lại
console.log(UserNameInput)

//6 giá trị mà javascript coi là falsy => 
    //1. false
    //2. 0
    //3. ''
    //4. null
    //5. undefined
    //6. NaN
    //check điểu kiện if(), ||, && là dựa trên falsy hoặc truthy
    //{}
    //"0" => truthy
    // "false" => truthy
    //[], mảng chứa phần tử rỗng thì là truthy
//ví dụ như bth
if(userNameInput !== '' && userNameInput !== null && userNameInput !== undefined){
    console.log('USER nhập giá trị')
}else{
    console.log('USER ko nhập giá trị')
}

//Cách dưới này gọn hơn vì falsy, khỏi cần xét nó khác null hay empty
if(userNameInput){
    console.log('USER nhập giá trị')

}else{
    console.log('USER ko nhập giá trị')
}

const erorMessage = [] //do nó là mảng, check độ dài của mảng xem có bao nhiêu phần tử
const report = erorMessage ? 'Co loi can xem lại' : 'Tat ca deu pass'
console.log(report)