import React, { useState } from "react";

export default function BaoGiaPage() {
  const [quotes, setQuotes] = useState([
    { id: "BG001", client: "Công ty TNHH ABC", amount: "150,000,000 ₫", status: "Chờ duyệt", date: "2026-05-01" },
    { id: "BG002", client: "Tập đoàn XYZ", amount: "500,000,000 ₫", status: "Đã duyệt", date: "2026-04-28" },
    { id: "BG003", client: "Nguyễn Văn A", amount: "25,000,000 ₫", status: "Từ chối", date: "2026-04-25" },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Đã duyệt": return { bg: "#dcfce7", text: "#166534" };
      case "Chờ duyệt": return { bg: "#fef9c3", text: "#854d0e" };
      case "Từ chối": return { bg: "#fee2e2", text: "#991b1b" };
      default: return { bg: "#f1f5f9", text: "#475569" };
    }
  };

  return (
    <div style={{ padding: "32px", animation: "fadeIn 0.5s ease" }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .quote-card { transition: all 0.3s ease; }
        .quote-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.06); }
        .btn-primary { transition: all 0.2s ease; }
        .btn-primary:hover { background: #1d4ed8 !important; transform: scale(1.02); }
      `}</style>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#1e293b", margin: "0 0 8px 0" }}>Quản lý Báo giá</h1>
          <p style={{ color: "#64748b", margin: 0 }}>Theo dõi và quản lý các báo giá cho khách hàng</p>
        </div>
        <button className="btn-primary" style={{
          background: "#2563eb", color: "white", border: "none", padding: "12px 24px",
          borderRadius: "8px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px"
        }}>
          <span>+</span> Tạo Báo Giá Mới
        </button>
      </div>

      <div style={{
        background: "white", borderRadius: "16px", padding: "24px",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)"
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", paddingBottom: "16px", borderBottom: "2px solid #f1f5f9", fontWeight: "600", color: "#475569" }}>
          <div>Mã Báo Giá</div>
          <div>Khách Hàng</div>
          <div>Tổng Tiền</div>
          <div>Trạng Thái</div>
          <div>Ngày Tạo</div>
        </div>
        
        <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {quotes.map((quote) => {
            const statusStyle = getStatusColor(quote.status);
            return (
              <div key={quote.id} className="quote-card" style={{
                display: "grid", gridTemplateColumns: "repeat(5, 1fr)", alignItems: "center",
                padding: "16px", borderRadius: "12px", border: "1px solid #f1f5f9", cursor: "pointer",
                background: "#f8fafc"
              }}>
                <div style={{ fontWeight: "600", color: "#2563eb" }}>{quote.id}</div>
                <div style={{ fontWeight: "500", color: "#1e293b" }}>{quote.client}</div>
                <div style={{ fontWeight: "600", color: "#0f172a" }}>{quote.amount}</div>
                <div>
                  <span style={{
                    background: statusStyle.bg, color: statusStyle.text,
                    padding: "6px 12px", borderRadius: "99px", fontSize: "13px", fontWeight: "600"
                  }}>
                    {quote.status}
                  </span>
                </div>
                <div style={{ color: "#64748b" }}>{quote.date}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
