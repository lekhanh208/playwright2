// //cấu trúc vòng lặp while
// //bao gồm : điểm xuất phát, điều kiện, giá trị cập nhật'
// let giaGame = 1000000
// let soTienTietKiem = 0
// let soTuan = 0
// while(soTienTietKiem < giaGame){
//     console.log(`Tuan ${soTuan + 1}. Dang co ${soTienTietKiem} `);
//     soTienTietKiem += 150000 //soTientk = soTientk + 150000
//     soTuan++
// }
// console.log(`Sau ${soTuan} tuan, tiet kiem được ${soTienTietKiem}`)

// for(let i = 0; i <= 5; i++){
//     if(i === 3){
//         console.log('bo qua so 3')
//         continue //chay sang vòng lặp kế tiếp
//     }

//     console.log(`so hien tai ${i}`)
// }

// for(let i = 0; i <= 5; i++){
//     if(i === 3){
//         console.log('bo qua so 3')
//         break //ko chay tiep dong duoi
//     }

//     console.log(`so hien tai ${i}`)
// }

// const products = ['apple', 'orange', 'grape']
// console.log(`so phan tu ${products.length}`)

// for (let i = 0; i < products.length; i++){
//     if(products[i] === 'orange'){
//         console.log('da tim thay qua cam')
//         break
//     }
//     console.log(`dang thuc hien vong lap voi qua: ${products[i]}`)
// }

// const browser = ['chrome', 'firefox', 'edge']
// const errorLog = []
// console.log(browser[3]) //ra undefined

// const testCases = ['login', 'logout']
// testCases.push('add to cart') //thêm phàn tử vào mảng
// console.log(`mang bay giờ là ${testCases} và length là ${testCases.length}`)

// const tasks = ['Task A', 'Task B', 'Task C']

// const newTasks = tasks.pop() //xóa phần tử cuối mảng, tấc động lên mảng gốc luôn

// console.log(tasks) // mảng chính
// console.log(`gia tri đã xóa ${newTasks}`) // mang mới sẽ giá trị đã bị xóa

// //for .. of
// const possibleBanner = ['#promo-popup', '.cookie-banner', 'data-ad=pop-up']
// const visibleBanner = '.cookie-banner'
// //cú pháp for, không có biến đếm index nhưng nhanh hơn
// //Selenium là for(biến : mảng){}
// for(const selector of possibleBanner){
//     console.log(selector);
//     if(selector === visibleBanner){
//         console.log('đã tìm thấy')
//         break
//     }
// }

// //map.filter.
// //cung cấp cả mảng, cả index vs giá trị
// //forEach: ko dùng break, hỗ trợ index

// possibleBanner.forEach(function(item, index){
//     console.log(`phan tu chi số ${index} là ${item}`)
// })

//return 
//1 tra ve 1 gia tri 
//ket thuc ham ngay lap tuc

function tinhTong(a, b){
  const result = a + b
  return result
}

const sum = tinhTong(3,5)
console.log(sum);

function checkAccess(age){

  if(age< 18){
    console.log('Chua du tuoi moi ban ra ngoai');
    return
  }
  console.log('Du tuoi vao. moi ban');
  

}

checkAccess(15)
checkAccess(20)

const tickets = ['Thường', 'Thường', 'VIP', 'Thường', 'VIP']
for (const ticket of tickets){
    console.log(`Dang kiem tra trả về: ${ticket}`);

    if (ticket === 'VIP'){
        console.log('Moi ban vao');
        break;
    }
}
let foundVIP = false;

tickets.forEach(function(ve){ //sé áp dụng từng item lên function
    if(foundVIP){
        console.log(`Da tim thay VIP, nhung van liec qua ve: ${ve}`)
        return
    }
    console.log(`Dang kiem tra ve ${ve}`)

    if(ve === 'VIP'){
        console.log(`=> Đã tìm thấy vé VIP mời vào`);
        foundVIP = true
    }

})

// Kịch bản: Phân tích Log Server
// Mục tiêu: Bạn có một mảng các chuỗi log từ server. Bạn cần tìm dòng log đầu tiên ghi nhận một lượt đăng nhập thất bại (status=FAIL) của dịch vụ xác thực người dùng (service=USER_AUTH).

// Quy trình xử lý:

// Tìm dòng log phù hợp đầu tiên.

// Từ dòng log đó, dùng các kỹ thuật xử lý chuỗi để trích xuất ra mã người dùng (uid) và mã lỗi (err_code).

// Ngay sau khi trích xuất thành công, dừng lại và không xử lý các dòng log còn lại.
const logEntries = [
  't=1m service=PAYMENT status=OK uid=101',
  't=2m service=USER_AUTH status=FAIL uid=205 err_code=401', 
  't=3m service=INVENTORY status=OK uid=302',
  't=4m service=USER_AUTH status=OK uid=205',
  't=5m service=USER_AUTH status=FAIL uid=404 err_code=404', 
];

let failedLoginInfo = null;

for(const log of logEntries){
    console.log(log);
    if(log.includes('status=FAIL' && 'service=USER_AUTH')){
        console.log(`đã tìm thấy dòng log tiềm năng: ${log}`);

        const parts = log.split(" ")
        console.log(`sau khi tách chuỗi, ${parts}`);

        let uid = null;
        let errCode = null;
        for (const part of parts){
            if(part.startsWith('uid=')){
                uid = part.replace('uid=', '')
            }
            if(part.startsWith('err_code=')){
                errCode = part.slice("err_code=".length) //ko có end thì nó lấy tới end
                //err_code=".length => đổi ra độ dài, thì hàm sẽ lấy từ vị trí đó cắt ra
            }
        }
        failedLoginInfo = {uID: uid, errCode: errCode}
        console.log('Da tim thay log thich hợp')

        break
    }
}

console.log(failedLoginInfo)
console.log(JSON.stringify(failedLoginInfo))

//MAP
const numbers = [1, 2, 3, 4, 5, 6] //lấy mỗi số ra mảng mới

//loop từng phần tử rồi trả ra currentItem, index, array
const doubleNumber = numbers.map(function(number){
    return number * 2
})
console.log('Mang ban dau', numbers)
console.log('Mang sau khi bien doi', doubleNumber)

const dailySales = [50, 65, 60, 80, 75]
const saleTrend = dailySales.map(function(currentItem, index, array){
    if(index === 0){
        return `Ngay 1: ${currentItem} {Bat dau}`
    }
    const previousSale = array[index - 1]
    const change = currentItem - previousSale

    return `Ngay ${index + 1}: ${currentItem} thay đôi ${change}`
})

console.log(saleTrend)
const result = saleTrend

//filter: nào thỏa điều kiện thì được đem vô mảng mới
const soChan = numbers.filter(function(item){
    return item % 2 === 0
})

console.log(`Mảng ban đầu: ${numbers}`)

console.log(`Mảng lúc sau: ${soChan}`)

//find(): nó trả ra giá trị đầu tiên luôn
const soLonHon3 = numbers.find(function(item){
    return item > 3
})

console.log('so lơn hơn 3 là' , soLonHon3)

const userArray = ['hoang', 'hoang@gmail.com', 30, 'admin']
//object
const userArrayObject = {
    name: 'hoang',
    email: 'hoang@gmail.com',
    age: 30,
    role: 'admin' //đặt key là ko có dấu ""
}

//truy cập thông tin object
//dùng dấu chấm
console.log(userArrayObject.name); //nếu name là String '' thì ko chấm được 
console.log(userArrayObject['name'])
console.log(userArrayObject.role);
userArrayObject.address = 'HN' //thêm vào
console.log(userArrayObject)

delete userArrayObject.name //xóa đi
console.log(userArrayObject)

const testData = {
    userName: 'An',
    password: '123',
    role: 'member'
}

const testDataAdmin = {
    userName: 'An',
    password: '123',
    role: 'member'
}
//dùng cho việc tạo data, lưu data

const apiResponse = {
    userId: 123,
    userName: 'testUser',
    email: '123@gmail.com'
}

console.log(`Cac key ở trong object: ${Object.keys(apiResponse)}`)
console.log(`Cac value ở trong object: ${Object.values(apiResponse)}`)

const products= [
    {name: 'Laptop', category: 'Electronics', price: 1200, inStock: true},
    {name: 'T-shirt', category: 'Cotton', price: 25, inStock: true},
    {name: 'Mouse', category: 'Electronics', price: 105, inStock: false},
]


//có 2 bước
//bước 1: lặp phần tử -> tạo đến phần tử đầu tiên 'Electronics' && product.inStock = true => trả ra
const sanPhamCanTim = products.filter(function(product){
    //trả ra loai hàng điện từ và phải còn instock
    return product.category === 'Electronics' && product.inStock //thỏa thì trả ra giá trị
        //bước 2: 

}).map(function(product){ //sau khi filter, mình đi map từng cái đó
    return{ //trả ra từng phần tử ra object
        name: product.name,
        finalPrice: product.price * 0.9
    }
}).find(function(product){ //trả ra mảng rồi, tìm trong đó tk nào < 1200
    return product.finalPrice < 1200
})

console.log(sanPhamCanTim)