function xyLyDonHang(donHang){
    console.log(`Bat dau xy ly Don hang voi ten ${donHang.tenTestCase}`);

    let tonKho = donHang.tonKho
    let donHangDaXyly = donHang.donHangDaXuLyTrongNgay

    console.log('Robot bat dau xu ly');
    //b1 kiem tra bao tri
    if(!donHang.dangBaoTri){
        console.log('He thong hoat dong. bat dau xy ly');
        //b2 kiem tra ton kho
        if(donHang.soLuongDat <=tonKho){
            console.log(`Ton kho: ${tonKho}, du hang de xy ly`);
            tonKho--
            console.log(`Ton kho sau khi tru: ${tonKho}`);

            //b3: phan tich rui ro
            let canXacMinh = false;
            if( (donHang.giaTriDonHang > 1000 && donHang.lichSuMuaHang < 3) || (!donHang.laThanhVienVip && donHang.yeuCauGiaoQuocTe)){
                canXacMinh = true
            }
            if(canXacMinh){
                console.log('Ket qua: Don hang can xac minh');    
            }else{
                console.log('Don hang duoc xy ly tu dong');
                donHangDaXyly++
                console.log(`Tong don hang da xy ly trong ngay: ${donHangDaXyly}`);
                
                
            }
            
        }else{
            console.log('HUY DON HANG DO HET TON KHO');
            
        }
        
    }else{
        console.log('HE THONG DANG BAO TRI');
        
    }

    console.log('Robot hoang thanh phien lam viec');
    
    return {
        tonKho: tonKho,
        donHangDaXylyTrongNgay: donHangDaXyly
    }

}


const testCases = [
{   tenTestCase:'Kiem tra xy ly don hang thanh cong (Happy Case)',
    dangbaoTri: false,
    tonKho: 20,
    soLuongDat: 1,
    giaTriDonHang: 500,
    lichSuMuaHang: 10,
    yeuCauGiaoQuocTe: false,
    laThanhVienVip: true,
    lichSuMuaHang: 10,
    donHangDaXuLyTrongNgay:152

},
{   tenTestCase:'Kiem tra xy ly don hang thanh cong (Happy Case)',
    dangbaoTri: false,
    tonKho: 1,
    soLuongDat: 2,
    giaTriDonHang: 500,
    lichSuMuaHang: 10,
    yeuCauGiaoQuocTe: false,
    laThanhVienVip: true,
    lichSuMuaHang: 10,
    donHangDaXuLyTrongNgay:152

},

]


function chayTatCaTestCase (){
    console.log('ROBOT XY LY DON HANG - CHAY TAT CA TEST CASE');

    for (let i =0 ; i< testCases.length; i++){
        const testCase = testCases[i]
        const ketQua = xyLyDonHang(testCase)

        console.log(`Ket qua mong doi: tonKho = ${ketQua.tonKho}, donHang = ${ketQua.donHangDaXylyTrongNgay}`);
        
    }


    
}
chayTatCaTestCase()

