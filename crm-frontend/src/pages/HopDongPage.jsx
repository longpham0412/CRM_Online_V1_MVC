import { useEffect, useState } from "react";
import HopDongList from "../components/HopDongList.jsx";
import HopDongForm from "../components/HopDongForm.jsx";

const trangThaiOptions = [
    { value: "all",           label: "Tất cả" },
    { value: "DangThucHien",  label: "Đang thực hiện" },
    { value: "TamDung",       label: "Tạm dừng" },
    { value: "ThanhLy",       label: "Thanh lý" },
];

export default function HopDongPage() {
    const [danhSach, setDanhSach]         = useState([]);
    const [loading, setLoading]           = useState(true);
    const [error, setError]               = useState(null);
    const [search, setSearch]             = useState("");
    const [filterTrangThai, setFilter]    = useState("all");
    const [showForm, setShowForm]         = useState(false);
    const [editItem, setEditItem]         = useState(null);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const fetchData = () => {
        setLoading(true);
        fetch("/api/hopdong")
            .then((res) => {
                if (!res.ok) throw new Error(`Lỗi ${res.status}`);
                return res.json();
            })
            .then((data) => { setDanhSach(data); setLoading(false); })
            .catch((err) => { setError(err.message); setLoading(false); });
    };

    useEffect(() => { fetchData(); }, []);

    const handleEdit    = (hd) => { setEditItem(hd); setShowForm(true); };
    const handleAddNew  = ()   => { setEditItem(null); setShowForm(true); };
    const handleClose   = ()   => { setShowForm(false); setEditItem(null); };

    const handleDelete = async () => {
        if (!deleteConfirm) return;
        try {
            const res = await fetch(`/api/hopdong/${deleteConfirm.id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Xóa thất bại");
            setDeleteConfirm(null);
            fetchData();
        } catch (err) {
            alert("Lỗi: " + err.message);
        }
    };

    // Thống kê
    const total         = danhSach.length;
    const dangThucHien  = danhSach.filter(hd => hd.trangThai === "DangThucHien").length;
    const tamDung       = danhSach.filter(hd => hd.trangThai === "TamDung").length;
    const sapHetHan     = danhSach.filter(hd => {
        if (!hd.thoiHan) return false;
        const diff = (new Date(hd.thoiHan) - new Date()) / (1000 * 60 * 60 * 24);
        return diff >= 0 && diff <= 30;
    }).length;

    const filtered = danhSach.filter((hd) => {
        const q = search.toLowerCase();
        const matchSearch =
            hd.maHopDong?.toLowerCase().includes(q) ||
            hd.khachHang?.tenKhachHang?.toLowerCase().includes(q) ||
            hd.khachHang?.maKhachHang?.toLowerCase().includes(q);
        const matchStatus =
            filterTrangThai === "all" || hd.trangThai === filterTrangThai;
        return matchSearch && matchStatus;
    });

    return (
        <div style={{ padding: "28px 32px", fontFamily: "sans-serif", color: "#1a1a2e" }}>

            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "22px", fontWeight: 700 }}>Hợp đồng</h1>
                    <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#999" }}>
                        Tổng: {total} hợp đồng
                    </p>
                </div>
                <button onClick={handleAddNew} style={{
                    padding: "10px 20px", borderRadius: "9px", border: "none",
                    background: "#2563eb", color: "#fff", cursor: "pointer",
                    fontSize: "14px", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px",
                }}>
                    + Thêm hợp đồng
                </button>
            </div>

            {/* Thống kê nhanh */}
            <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
                {[
                    { label: "Tổng hợp đồng",    value: total,        color: "#2563eb", bg: "#eff6ff" },
                    { label: "Đang thực hiện",    value: dangThucHien, color: "#16a34a", bg: "#dcfce7" },
                    { label: "Tạm dừng",          value: tamDung,      color: "#d97706", bg: "#fef3c7" },
                    { label: "Sắp hết hạn (30 ngày)", value: sapHetHan, color: "#dc2626", bg: "#fee2e2" },
                ].map((stat) => (
                    <div key={stat.label} style={{
                        background: stat.bg, borderRadius: "10px", padding: "12px 20px",
                        display: "flex", flexDirection: "column", gap: "2px", minWidth: "140px",
                    }}>
                        <span style={{ fontSize: "12px", color: stat.color, fontWeight: 500 }}>{stat.label}</span>
                        <span style={{ fontSize: "22px", fontWeight: 700, color: stat.color }}>{stat.value}</span>
                    </div>
                ))}
            </div>

            {/* Bộ lọc */}
            <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
                <input
                    type="text"
                    placeholder="Tìm mã HĐ hoặc tên khách hàng..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        padding: "9px 14px", borderRadius: "8px", border: "1px solid #dde1e7",
                        fontSize: "14px", minWidth: "280px", outline: "none",
                    }}
                />
                <select
                    value={filterTrangThai}
                    onChange={(e) => setFilter(e.target.value)}
                    style={{
                        padding: "9px 14px", borderRadius: "8px", border: "1px solid #dde1e7",
                        fontSize: "14px", background: "#fff", cursor: "pointer", outline: "none",
                    }}
                >
                    {trangThaiOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            {/* Loading / Error / Table */}
            {loading && (
                <div style={{ textAlign: "center", padding: "60px", color: "#aaa" }}>
                    Đang tải dữ liệu...
                </div>
            )}
            {error && (
                <div style={{
                    background: "#fdecea", border: "1px solid #f5c6cb",
                    borderRadius: "8px", padding: "14px", color: "#c0392b", fontSize: "14px",
                }}>
                    ⚠️ {error}
                </div>
            )}
            {!loading && !error && (
                <HopDongList
                    danhSach={filtered}
                    onEdit={handleEdit}
                    onDelete={(hd) => setDeleteConfirm(hd)}
                />
            )}

            {/* Form Thêm/Sửa */}
            {showForm && (
                <HopDongForm
                    hopDong={editItem}
                    onClose={handleClose}
                    onSaved={fetchData}
                />
            )}

            {/* Confirm Xóa */}
            {deleteConfirm && (
                <div style={{
                    position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
                    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
                }}>
                    <div style={{
                        background: "#fff", borderRadius: "14px", padding: "28px 32px",
                        width: "380px", textAlign: "center", boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
                    }}>
                        <div style={{ fontSize: "36px", marginBottom: "12px" }}>🗑️</div>
                        <h3 style={{ margin: "0 0 8px", fontSize: "17px", fontWeight: 600 }}>Xác nhận xóa</h3>
                        <p style={{ color: "#666", fontSize: "14px", margin: "0 0 24px" }}>
                            Bạn có chắc muốn xóa hợp đồng{" "}
                            <strong>{deleteConfirm.maHopDong}</strong>?
                            <br />Hành động này không thể hoàn tác.
                        </p>
                        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                            <button onClick={() => setDeleteConfirm(null)} style={{
                                padding: "9px 22px", borderRadius: "8px", border: "1px solid #dde1e7",
                                background: "#fff", cursor: "pointer", fontSize: "14px",
                            }}>
                                Hủy
                            </button>
                            <button onClick={handleDelete} style={{
                                padding: "9px 22px", borderRadius: "8px", border: "none",
                                background: "#dc2626", color: "#fff", cursor: "pointer",
                                fontSize: "14px", fontWeight: 500,
                            }}>
                                Xóa
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}