import { useState } from "react";
import HopDongPage from "./pages/HopDongPage.jsx";
import BaoGiaPage from "./pages/BaoGiaPage.jsx";
import BaoCaoPage from "./pages/BaoCaoPage.jsx";

const menuItems = [
  { key: "dashboard", label: "Dashboard",  icon: "▦"  },
  { key: "khachhang", label: "Khách hàng", icon: "👥" },
  { key: "hopdong",   label: "Hợp đồng",   icon: "📝" },
  { key: "baogias",   label: "Báo giá",    icon: "📄" },
  { key: "sanpham",   label: "Sản phẩm",   icon: "📦" },
  { key: "baocao",    label: "Báo cáo",    icon: "📊" },
];

export default function App() {
  const [activePage, setActivePage] = useState("hopdong");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderPage = () => {
    switch (activePage) {
      case "hopdong": return <HopDongPage />;
      case "baogias": return <BaoGiaPage />;
      case "baocao": return <BaoCaoPage />;
      default:
        return (
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              height: "100%", color: "#bbb", fontSize: "16px", flexDirection: "column", gap: "12px",
            }}>
              <span style={{ fontSize: "48px" }}>🚧</span>
              Trang <strong>{menuItems.find(m => m.key === activePage)?.label}</strong> đang phát triển
            </div>
        );
    }
  };

  return (
      <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif", background: "#f4f6fb" }}>

        {/* Sidebar */}
        <div style={{
          width: sidebarOpen ? "230px" : "60px",
          background: "#1e2a3a",
          display: "flex", flexDirection: "column",
          transition: "width 0.25s ease",
          overflow: "hidden", flexShrink: 0,
        }}>
          {/* Logo */}
          <div style={{
            padding: "20px 16px", display: "flex", alignItems: "center",
            gap: "10px", borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px",
              background: "#2563eb", display: "flex", alignItems: "center",
              justifyContent: "center", color: "#fff", fontWeight: 700,
              fontSize: "16px", flexShrink: 0,
            }}>C</div>
            {sidebarOpen && (
                <span style={{ color: "#fff", fontWeight: 700, fontSize: "16px", whiteSpace: "nowrap" }}>
              CRM
            </span>
            )}
          </div>

          {/* Menu */}
          <nav style={{ flex: 1, padding: "12px 8px" }}>
            {menuItems.map((item) => (
                <button
                    key={item.key}
                    onClick={() => setActivePage(item.key)}
                    style={{
                      width: "100%", display: "flex", alignItems: "center", gap: "12px",
                      padding: "10px 12px", borderRadius: "8px", border: "none",
                      background: activePage === item.key ? "rgba(37,99,235,0.25)" : "transparent",
                      color: activePage === item.key ? "#60a5fa" : "#94a3b8",
                      cursor: "pointer", fontSize: "14px", fontWeight: activePage === item.key ? 600 : 400,
                      textAlign: "left", marginBottom: "2px", transition: "background 0.15s",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={e => { if (activePage !== item.key) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                    onMouseLeave={e => { if (activePage !== item.key) e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ fontSize: "16px", flexShrink: 0 }}>{item.icon}</span>
                  {sidebarOpen && <span>{item.label}</span>}
                </button>
            ))}
          </nav>

          {/* Toggle button */}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{
            margin: "12px 8px", padding: "10px", borderRadius: "8px",
            border: "none", background: "rgba(255,255,255,0.06)",
            color: "#94a3b8", cursor: "pointer", fontSize: "16px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>

        {/* Main */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* Topbar */}
          <div style={{
            height: "56px", background: "#fff", borderBottom: "1px solid #eef0f4",
            display: "flex", alignItems: "center", padding: "0 24px",
            justifyContent: "space-between", flexShrink: 0,
          }}>
          <span style={{ fontSize: "15px", fontWeight: 600, color: "#1a1a2e" }}>
            {menuItems.find(m => m.key === activePage)?.label}
          </span>
            <div style={{
              width: "34px", height: "34px", borderRadius: "50%",
              background: "#2563eb", display: "flex", alignItems: "center",
              justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: "14px",
              cursor: "pointer",
            }}>
              A
            </div>
          </div>

          {/* Page Content */}
          <div style={{ flex: 1, overflowY: "auto" }}>
            {renderPage()}
          </div>
        </div>
      </div>
  );
}