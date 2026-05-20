export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 pt-4 pb-3">
      <div className="container">
        <div className="row">
          
          {/* CỘT 1: THÔNG TIN CHUNG */}
          <div className="col-md-4 text-center p-4">
            <h5>LUNA BEAUTY</h5>
            <p>Chuyên cung cấp các sản phẩm mỹ phẩm và chăm sóc sắc đẹp cao cấp.</p>
            <p className="mb-1">
              <b>Hotline:</b> 0123 456 789
            </p>
            <p>
              <b>Email:</b> lunabeauty@gmail.com
            </p>
          </div>

          {/* CỘT 2: ĐỊA CHỈ & GIỜ HOẠT ĐỘNG */}
          <div className="col-md-4 text-center p-4">
            <h5>ĐỊA CHỈ</h5>
            <p>
              Vincom Center Đồng Khởi, 72 Lê Thánh Tôn, Phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh, Việt Nam
            </p>
            <p className="mb-0">Giờ mở cửa: 9:00 - 22:00</p>
          </div>

          {/* CỘT 3: BẢN ĐỒ GOOGLE MAPS */}
          <div className="col-md-4 text-center p-4">
            <h5>BẢN ĐỒ</h5>
            <iframe
              title="Luna Beauty Map"
              allowFullScreen
              height="200"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              // Đã sửa lại đường dẫn nhúng bản đồ chuẩn của Google Maps tại Vincom Đồng Khởi
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.453314541818!2d106.70014297573618!3d10.777321159190132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f48375e5339%3A0xf6fb9e9f6bf6025e!2sVincom%20Center%20%C4%90%E1%BB%93ng%20Kh%E1%BB%9Fi!5e0!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn"
              style={{
                border: "0",
                borderRadius: "8px", // Bo góc nhẹ cho bản đồ trông đẹp hơn
              }}
              width="100%"
            ></iframe>
          </div>
        </div>

        <hr className="bg-light" />

        {/* BẢN QUYỀN PHÍA DƯỚI */}
        <div className="text-center">
          <p className="mb-0 text-muted small">
            &copy; 2026 Cửa Hàng Mỹ Phẩm LUNA BEAUTY. Welcome everyone.
          </p>
        </div>
      </div>
    </footer>
  );
}