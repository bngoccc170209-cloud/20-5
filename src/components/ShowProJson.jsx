import axios from "axios";
import { useEffect, useState } from "react";

export default function ConnectAPI() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Các state phục vụ bộ lọc
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");

  // State điều khiển ẩn/hiện danh mục (Hữu ích khi xem trên điện thoại)
  const [showCategories, setShowCategories] = useState(true);

  useEffect(() => {
    axios
      .get("https://firestore.googleapis.com/v1/projects/bngoc-d68a7/databases/(default)/documents/product")
      .then((res) => {
        const rawDocs = res.data.documents || [];

        const formattedProducts = rawDocs.map((doc) => {
          const fields = doc.fields || {};
          return {
            docId: doc.name.split("/").pop(), 
            id: fields.id ? Number(fields.id.integerValue) : null,
            ten: fields.ten ? fields.ten.stringValue : "Không có tên",
            hinh: fields.hinh ? fields.hinh.stringValue : "",
            gia: fields.gia ? Number(fields.gia.integerValue) : 0,
          };
        });

        setProducts(formattedProducts);
      })
      .catch((err) => {
        console.error("Lỗi kết nối API:", err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, []);

  // LOGIC LỌC SẢN PHẨM
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.ten.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedCategory === "Phấn khối") {
      return matchesSearch && product.ten.toLowerCase().includes("khối");
    }
    if (selectedCategory === "Phấn má") {
      return matchesSearch && (product.ten.toLowerCase().includes("má") || product.ten.toLowerCase().includes("blush"));
    }
    
    return matchesSearch;
  });

  if (loading) return <p className="text-center w-100 mt-5">Đang tải...</p>;
  if (error) return <p className="text-center w-100 text-danger mt-5">Lỗi khi tải dữ liệu.</p>;

  return (
    <div className="container-fluid mt-4 px-md-5">
      
      {/* THANH TÌM KIẾM PHÍA TRÊN CÙNG */}
      <div className="row mb-4 justify-content-center">
        <div className="col-12 col-md-6">
          <div className="input-group shadow-sm">
            <span className="input-group-text bg-white border-end-0">🔍</span>
            <input
              type="text"
              className="form-control border-start-0 ps-0"
              placeholder="Nhập tên sản phẩm cần tìm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="btn btn-outline-secondary" type="button" onClick={() => setSearchTerm("")}>
                Xóa
              </button>
            )}
          </div>
        </div>
      </div>

      {/* BẮT ĐẦU CHIA LAYOUT: TRÁI (DANH MỤC) - PHẢI (SẢN PHẨM) */}
      <div className="row g-4">
        
        {/* 1. SIDEBAR DANH MỤC (BÊN TRÁI) */}
        <div className="col-12 col-md-3">
          {/* Nút bấm ẩn/hiện danh mục chỉ hữu dụng khi ở màn hình điện thoại nhỏ */}
          <button 
            className="btn btn-outline-secondary w-100 d-md-none mb-3"
            onClick={() => setShowCategories(!showCategories)}
          >
            {showCategories ? "🙈 Ẩn bộ lọc" : "📁 Hiện bộ lọc"}
          </button>

          {showCategories && (
            <div className="card shadow-sm p-3 sticky-md-top" style={{ top: "20px" }}>
              <h5 className="fw-bold mb-3 pb-2 border-bottom">Danh Mục</h5>
              
              {/* Thay đổi kiểu dáng từ Button sang List-Group để nhìn giống thanh Sidebar hơn */}
              <div className="list-group list-group-flush">
                <button
                  type="button"
                  className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center border-0 rounded mb-1 ${selectedCategory === "Tất cả" ? "active bg-dark text-white" : ""}`}
                  onClick={() => setSelectedCategory("Tất cả")}
                >
                  <span>Tất cả</span>
                  <span className={`badge rounded-pill ${selectedCategory === "Tất cả" ? "bg-light text-dark" : "bg-secondary text-white"}`}>
                    {products.length}
                  </span>
                </button>

                <button
                  type="button"
                  className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center border-0 rounded mb-1 ${selectedCategory === "Phấn má" ? "active bg-dark text-white" : ""}`}
                  onClick={() => setSelectedCategory("Phấn má")}
                >
                  <span>Phấn má</span>
                </button>

                <button
                  type="button"
                  className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center border-0 rounded mb-1 ${selectedCategory === "Phấn khối" ? "active bg-dark text-white" : ""}`}
                  onClick={() => setSelectedCategory("Phấn khối")}
                >
                  <span>Phấn khối</span>
                </button>
              </div>

              {/* Thông tin bộ lọc nhỏ bổ sung */}
              {searchTerm && (
                <div className="mt-3 p-2 bg-light rounded text-muted small">
                  Từ khóa: <b>"{searchTerm}"</b>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 2. KHU VỰC HIỂN THỊ SẢN PHẨM (BÊN PHẢI) */}
        <div className="col-12 col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-3 text-muted small">
            <div>Bộ lọc: <span className="fw-bold text-dark">{selectedCategory}</span></div>
            <div>Tìm thấy: <span className="fw-bold text-dark">{filteredProducts.length}</span> sản phẩm</div>
          </div>

          <div className="row g-3">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                // Màn hình lớn chia 3 cột (col-md-4), màn hình siêu lớn chia 4 cột (col-lg-4)
                <div className="col-12 col-sm-6 col-md-4" key={item.docId || item.id}>
                  <div className="card h-100 shadow-sm product-card">
                    <img 
                      src={`/img/${item.hinh}`} 
                      className="card-img-top img-fluid product-img sph"  
                      alt={item.ten}
                      onError={(e) => { e.target.src = "https://placehold.co/300x200?text=No+Image"; }}
                    />
                    <div className="card-body text-center">
                      <h5 className="card-title text-truncate-2" style={{ fontSize: "1rem", height: "42px" }}>{item.ten}</h5>
                      <p className="text-danger fw-bold mb-0">{item.gia.toLocaleString()} VND</p> 
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center mt-5 text-secondary">
                <p className="fs-5">Không tìm thấy sản phẩm nào phù hợp!</p>
                <button className="btn btn-sm btn-secondary mt-2" onClick={() => { setSearchTerm(""); setSelectedCategory("Tất cả"); }}>
                  Đặt lại bộ lọc
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}