import React from "react";

export default function BaoCaoPage() {
  const stats = [
    { title: "Tổng Doanh Thu", value: "1,250,000,000 ₫", trend: "+15%", color: "#3b82f6" },
    { title: "Khách Hàng Mới", value: "124", trend: "+5%", color: "#10b981" },
    { title: "Hợp Đồng Đã Ký", value: "45", trend: "-2%", color: "#f59e0b" },
    { title: "Tỷ Lệ Chuyển Đổi", value: "24.5%", trend: "+8%", color: "#8b5cf6" },
  ];

  return (
    <div style={{ padding: "32px", animation: "fadeIn 0.5s ease" }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .stat-card { transition: all 0.3s ease; }
        .stat-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.06); }
        .chart-bar { transition: height 1s cubic-bezier(0.4, 0, 0.2, 1); }
      `}</style>

      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#1e293b", margin: "0 0 8px 0" }}>Báo Cáo Thống Kê</h1>
        <p style={{ color: "#64748b", margin: 0 }}>Tổng quan tình hình kinh doanh và hiệu suất</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", marginBottom: "32px" }}>
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card" style={{
            background: "white", padding: "24px", borderRadius: "16px",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)",
            position: "relative", overflow: "hidden"
          }}>
            <div style={{ width: "4px", height: "100%", background: stat.color, position: "absolute", left: 0, top: 0 }}></div>
            <div style={{ color: "#64748b", fontSize: "14px", fontWeight: "500", marginBottom: "8px" }}>{stat.title}</div>
            <div style={{ fontSize: "24px", fontWeight: "700", color: "#1e293b", marginBottom: "8px" }}>{stat.value}</div>
            <div style={{
              display: "inline-block", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: "600",
              background: stat.trend.startsWith("+") ? "#dcfce7" : "#fee2e2",
              color: stat.trend.startsWith("+") ? "#166534" : "#991b1b"
            }}>
              {stat.trend} so với tháng trước
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
        <div style={{
          background: "white", padding: "24px", borderRadius: "16px",
          boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
        }}>
          <h2 style={{ fontSize: "18px", fontWeight: "600", color: "#1e293b", margin: "0 0 24px 0" }}>Doanh Thu Theo Tháng</h2>
          <div style={{ height: "250px", display: "flex", alignItems: "flex-end", gap: "12px" }}>
            {[40, 65, 45, 80, 55, 95, 75, 100].map((h, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                <div className="chart-bar" style={{
                  width: "100%", height: `${h}%`, background: "linear-gradient(180deg, #3b82f6 0%, #60a5fa 100%)",
                  borderRadius: "6px 6px 0 0"
                }}></div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>T{i+1}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          background: "white", padding: "24px", borderRadius: "16px",
          boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
        }}>
          <h2 style={{ fontSize: "18px", fontWeight: "600", color: "#1e293b", margin: "0 0 24px 0" }}>Trạng Thái Báo Giá</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              { label: "Đã Duyệt", percent: 65, color: "#10b981" },
              { label: "Chờ Duyệt", percent: 25, color: "#f59e0b" },
              { label: "Từ Chối", percent: 10, color: "#ef4444" }
            ].map((item, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "14px" }}>
                  <span style={{ fontWeight: "500", color: "#475569" }}>{item.label}</span>
                  <span style={{ fontWeight: "600", color: "#1e293b" }}>{item.percent}%</span>
                </div>
                <div style={{ width: "100%", height: "8px", background: "#f1f5f9", borderRadius: "4px", overflow: "hidden" }}>
                  <div style={{ width: `${item.percent}%`, height: "100%", background: item.color, borderRadius: "4px" }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
