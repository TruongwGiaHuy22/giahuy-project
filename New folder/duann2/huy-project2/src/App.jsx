import { useState } from 'react'
import anh from './assets/anh.png'
import nu from './assets/nu.png'
import {ThongTin} from './compoment/nanana.jsx';
import './App.css'
function App(){
  return (
    <>
      <div id="grid-menber0">
        <ThongTin
          avatar={anh}
          hovaten="Trương Gia Huy"
          donvicongtac="MaLaisia"
        />
       <ThongTin
        avatar={nu}
          hovaten="Lưu Thị Ngọc Lành"
          donvicongtac="KonTum"
        />
        <ThongTin
         avatar={anh}
          hovaten="Nguyễn Hoàng Nam"
          donvicongtac="Phú Quốc"
        />
        <ThongTin
         avatar={nu}
          hovaten="A loi"
          donvicongtac="Campuchia"
        />
        <ThongTin 
         avatar={anh}
          hovaten="Nguyễn Quốc Cường"
          donvicongtac="Gia Lai"
        />
        <ThongTin 
         avatar={anh}
          hovaten="Phạm Tạ Quốc Thịnh"
          donvicongtac="KonTum"
        />
        <ThongTin
         avatar={anh}
          hovaten="Trần ĐÌnh Khánh"
          donvicongtac="Philipin"
        />

        <ThongTin
         avatar={nu}
          hovaten="Dương Thị Thanh Thủy"
          donvicongtac="Quãng Ngãi"
        />

        <ThongTin
         avatar={nu}
          hovaten="lê Khánh Trúc"
          donvicongtac="Khánh Hòa"
        />

        <ThongTin
         avatar={nu}
          hovaten="A Tuấn"
          donvicongtac="Thanh Hóa"
        />


        <ThongTin
         avatar={anh}
          hovaten="A Ngọc Kiểm"
          donvicongtac="Bắc Ninh"
        />

        <ThongTin
         avatar={nu}
          hovaten="A Tuấn Hưng"
          donvicongtac="Quảng Bình"
        />
      </div>
    </>
  )
}
export default App;