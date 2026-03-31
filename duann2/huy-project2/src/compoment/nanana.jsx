export function ThongTin({ avatar, hovaten, donvicongtac }) {
  return (
    <section className="box">
      <img src={avatar} width="100" />
      <p>Họ Và Tên: {hovaten}</p>
      <p>Đơn Vị Công Tác: {donvicongtac}</p>
      <button> Xem Chi Tiet</button>
    </section>
  );
}