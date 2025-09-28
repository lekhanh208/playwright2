//https://git-scm.com/
//Mkdir ten_thu_muc
//https://desktop.github.com/download/
//Window powershell
//Git log
//git config --global --list
//Git satus
//Git commit -m “ten commit”
//Git push
//git pull
//.gitignore
//git rm --cached -r Bai5/
//Folder thi them -r
//meomew-auto
//Pull/push/commit
const bienCanChuyenVeNumber = "3"

const bienDaChuyenVeNumber = +bienCanChuyenVeNumber

console.log(`Bien da chuyen ve number co dang la ${typeof(bienCanChuyenVeNumber)} va co gia tri la ${bienCanChuyenVeNumber}`);

// const bienCanChuyenVeNumber = "3aaaaa"

// const bienDaChuyenVeNumber = +bienCanChuyenVeNumber

// console.log(`Bien da chuyen ve number co dang la ${typeof(bienDaChuyenVeNumber)} va co gia tri la ${bienDaChuyenVeNumber}`);

//const tenBien = function(thamso){
//return kết quả}

const tinhHieu = function(a, b){
    return a -b //phải có return
}

const ketQua = tinhHieu(8, 5)
console.log(ketQua)

//arrow function
// const tenBien = (tham so) =>{
//     return kết quả
// }
const tinhNhan = (a,b) => a*b
const tinhNhan2 = (a,b) => {
    return a*b
} // dùng dấu { } thì phải có return
console.log(tinhNhan(2,3))
console.log(tinhNhan2(2,3))

//có thê gọi function trước khi khai báo nếu chỉ khai báo function
//hoisting: khai báo trc, định nghĩa sau
console.log(tong(1,3))

function tong(a,b){
    return a+b
}
