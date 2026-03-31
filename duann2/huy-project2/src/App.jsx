import { useState } from 'react'
const images = import.meta.glob("./assets/*.png", { eager: true });
const avatars = {};
for (const path in images) {
  const name = path.split("/").pop();
  avatars[name] = images[path].default;
}
import {ThongTin} from './compoment/nanana.jsx'; 
import './App.css'
function App(){
  return (
    <>
      <div id="grid-menber0">
        <ThongTin
          avatar={avatars["1.png"]}
          hovaten="Trương Gia Huy"
          donvicongtac="MaLaisia"
        />
       <ThongTin
         avatar={avatars["9.png"]}
          hovaten="Lưu Thị Ngọc Lành"
          donvicongtac="KonTum"
        />
        <ThongTin
        avatar={avatars["3.png"]}
          hovaten="Nguyễn Hoàng Nam"
          donvicongtac="Phú Quốc"
        />
        <ThongTin
          avatar={avatars["4.png"]}
          hovaten="A loi"
          donvicongtac="Campuchia"
        />
        <ThongTin 
         avatar={avatars["5.png"]}
          hovaten="Nguyễn Quốc Cường"
          donvicongtac="Gia Lai"
        />
        <ThongTin 
       avatar={avatars["6.png"]}
          hovaten="Phạm Tạ Quốc Thịnh"
          donvicongtac="KonTum"
        />
        <ThongTin
          avatar={avatars["7.png"]}
          hovaten="Trần ĐÌnh Khánh"
          donvicongtac="Philipin"
        />
        <ThongTin
          avatar={avatars["2.png"]}
          hovaten="Phan Thanh Thanh"
          donvicongtac="Quãng Ngãi"
        />
        <ThongTin
          avatar={avatars["8.png"]}
          hovaten="Nguyen Nguyen Duc"
          donvicongtac="Khánh Hòa"
        />
      </div>
    </>
  )
}
export default App;