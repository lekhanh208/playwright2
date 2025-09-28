//class trong JS
//nên viết tên chữ cái đầu tiên, 2 từ trở lên cũng vậy
//ng khai báo classs hay sử dụng class là instance
// class TenClass {
//     //1. Class fields: khai báo thuộc tính mặc định
//     tenThuocTinhMacDinh = 'gia tri'

//     //2. Constructor (hàm khởi tạo)
//     constructor(thamso1){
//         //this ở tham số 1 được khai báo ở constructor truyền vào
//         this.thuocTinh1 = thamso1
//     }

//     //3. Method (phuong thức - hanh vi)
//     tenPhuongThuc(){

//     }
// }

class Car {
    //class field
    isEngineOn = false
    //Constructor
    constructor(brand, color){
        //trong constructor sẽ có brand, this.brand, và giá trị brand đó sẽ được lấy từ tham số
        //truyền từ constructor
        this.brand = brand
        this.color = color
        //nếu ko dùng this thì sẽ bị undefined
    }

    //phuong thức
    startEngine = ()=>{
        this.isEngineOn = true
        console.log(`Dong co xe ${this.brand} đã được khởi động`);
    }

    displayInfo = ()=>{
        console.log(`Đây là chiếc xe ${this.brand} màu ${this.color}`);
    }
}

//sử dụng
const car1 = new Car('Toyoya', 'Den')
console.log(`car1 có thuộc tính ${car1.isEngineOn}`);
car1.displayInfo()
car1.startEngine()
//sau khi chạy start thì isEngineOn gán lại bằng true
console.log(`isEngine sau khi start ${car1.isEngineOn}`)

const car2 = new Car('Ford', 'Trang')
car2.displayInfo()

class nguoiDung {
    constructor(email, tenHienThi = 'Khach', vaiTro = 'user'){
        //trên là giá trị default, nếu ko truyền vào thì nó trả ra default
        this.email = email
        this.tenHienThi = tenHienThi
        this.vaiTro = vaiTro
    }
    gioiThieu(){
        console.log(`Ten ${this.tenHienThi}, Email: ${this.email}, vai trò: ${this.vaiTro}`)
    }
}
const user1 = new nguoiDung('user@gmail.com')
user1.gioiThieu()

const user2 = new nguoiDung('user2@gmail.com', 'User2')
user2.gioiThieu()

//4 cái thuộc tính quan trọng OOP
//1. tính đóng gói

class Shape{
    draw(){
        console.log('ve hinh dang chung');
        
    }
}
class Circle extends Shape {
    draw(){
        console.log('ve 1 hinh tron');
        
    }
}

class Square extends Shape {
    draw(){
        console.log(' ve 1 hinh vuong');
        
    }
}
const shapes = [new Circle(), new Square(), new Shape()
    
]
shapes.forEach(shape => shape.draw())

//page-objects
// -- BasePage.js =>class cha chua cac hanh dong chung
// -- LoginPage.js =>class cho trang dang nhap
// -- HomePage.js => class cho trang chu
//tests
// login.test.js // kich ban test 
//export => import
//File basePage.js
//playwright => se co 1 gia tri chinh la page (driver o trong selenium,)
class BasePage {
    constructor(page, url) {
        this.page = page
        this.url = url
    }

    async navigateTo() {
        // this.page.navigateTo()
        console.log(`ACTION: dang dieu huong toi trang ${this.url}`);
    }
}
//File LoginPage.js
class Loginpage extends BasePage {
    //locator( vi tri cac element o tren UI)
    userNameInput = '#username'
    passwordInput = '#password'
    loginButton = '#login-button'
    constructor(page) {
        super(page, '/login')
    }
    async enterUsername(username) {
        console.log(`ACTION: Nhap username ${username} vao o ${this.userNameInput}`);
    }
    async enterPassword(password) {
        console.log(`ACTION: Nhap username ${password} vao o ${this.passwordInput}`);
    }
    async clickLoginButton() {
        console.log(`ACTION: Click vao nut ${this.loginButton}`);
    }
    async login(username, password){
        console.log(`WORKFLOW - THU HIEN DANG NHAP VOI USER ${username}`);
        await this.enterUsername(username)
        await this.enterPassword(password)
        await this.clickLoginButton()
        
    }
}
class HomePage extends BasePage {
    welComemessage = '#welcome-message'
    constructor(page){
        super(page, '/home')
    }
    async getWelcomeMessage(){
        console.log(`ACTION:Lay noi dung tu ${this.welComemessage}`);
        return 'Chao mung ban quay tro lai'
        
    }
}
//file login.test.js
//test case 2. -> const loginPage = new LoginPage(page)=> 
async function runLoginTest() {
    console.log('BAT DAU KICH BAN - DANG NHAP THANH CONG');
    //gia lap doi tuong 'page' 
    const fakePage = {name: 'Fake page'}
    const loginPage = new Loginpage(fakePage)
    const homePage = new HomePage(fakePage)
    //1. Dieu huong toi trang dang nhap
    await loginPage.navigateTo()
    //2 thuc hien hanh dong dang nhap\
    await loginPage.login('Hoang', '1234567')
    //3 chuyen sang trang chu va lay ket qua
    homePage.navigateTo
    const message = await homePage.getWelcomeMessage()
    if(message.includes('Chao mung ban quay tro lai')){
        console.log('TES PASSSED');
        
    }else{
        console.log('TEST FAILED');
        
    }
    
}

runLoginTest()

class BankAccount {
    #balance
    constructor(soDuBandau){
        if(soDuBandau> 0){
            this.#balance = soDuBandau
        }else{
            this.#balance = 0
        }
    }
    get balance(){
       console.log('-> getter duoc goi: lay so du');
       return this.#balance
        
    }
    set balance(soTien){
        console.log('-> setter duoc goi');
        this.#balance = soTien
        
    }
    rutTien(soTien){
        if(soTien > this.#balance){
            console.error('loi ko du so du')
            
        }
        this.#balance -= soTien
    }
}
const taiKhoanBank = new BankAccount(50000)
console.log(taiKhoanBank.balance);
taiKhoanBank.balance = -20000
console.log(taiKhoanBank.balance);