const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("vi-VN", {
        day: "2-digit", month: "2-digit", year: "numeric",
    });
};

const formatMoney = (val) => {
    if (!val && val !== 0) return "—";
    return Number(val).toLocaleString("vi-VN") + " ₫";
};

const trangThaiConfig = {
    Nhap:      { label: "Nháp",      bg: "#f1f5f9", color: "#64748b" },
    DaGui:     { label: "Đã gửi",    bg: "#e6f1fb", color: "#185fa5" },
    ChapNhan:  { label: "Chấp nhận", bg: "#dcfce7", color: "#16a34a" },
    TuChoi:    { label: "Từ chối",   bg: "#fee2e2", color: "#dc2626" },
};

export default function BaoGiaList({ danhSach, onEdit, onDelete }) {
    if (danhSach.length === 0) {
        return (
            <div style={{
                textAlign: "center", padding: "60px 0", color: "#bbb",
                border: "1px dashed #e0e0e0", borderRadius: "10px", fontSize: "15px",
            }}>
                Không tìm thấy báo giá nào
            </div>
        );
    }

    return (
        <div style={{ overflowX: "auto", borderRadius: "10px", border: "1px solid #eef0f4" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                <thead>
                <tr style={{ background: "#f7f8fa" }}>
                    {["#", "Mã báo giá", "Khách hàng", "Tổng tiền", "Trạng thái", "Ngày tạo", "Thao tác"].map((col) => (
                        <th key={col} style={{
                            padding: "12px 14px", textAlign: "left", fontWeight: 600,
                            color: "#666", fontSize: "13px", whiteSpace: "nowrap",
                            borderBottom: "1px solid #eef0f4",
                        }}>{col}</th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {danhSach.map((bg, index) => {
                    const tt = trangThaiConfig[bg.trangThai] ?? { label: bg.trangThai, bg: "#f1f5f9", color: "#64748b" };
                    return (
                        <tr key={bg.id}
                            style={{ borderBottom: "1px solid #f5f5f5", background: "#fff" }}
                            onMouseEnter={e => e.currentTarget.style.background = "#f8faff"}
                            onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                        >
                            <td style={{ padding: "11px 14px", color: "#bbb" }}>{index + 1}</td>
                            <td style={{ padding: "11px 14px", fontWeight: 600, color: "#2563eb" }}>
                                {bg.maBaoGia}
                            </td>
                            <td style={{ padding: "11px 14px", fontWeight: 500 }}>
                                {bg.khachHang?.tenKhachHang ?? "—"}
                                <div style={{ fontSize: "12px", color: "#999", fontWeight: 400 }}>
                                    {bg.khachHang?.maKhachHang}
                                </div>
                            </td>
                            <td style={{ padding: "11px 14px", fontWeight: 500, color: "#1a1a2e" }}>
                                {formatMoney(bg.tongTien)}
                            </td>
                            <td style={{ padding: "11px 14px" }}>
                                <span style={{
                                    display: "inline-block", padding: "3px 10px", borderRadius: "20px",
                                    fontSize: "12px", fontWeight: 500,
                                    background: tt.bg, color: tt.color,
                                }}>{tt.label}</span>
                            </td>
                            <td style={{ padding: "11px 14px", color: "#999", whiteSpace: "nowrap" }}>
                                {formatDate(bg.createdAt)}
                            </td>
                            <td style={{ padding: "11px 14px", whiteSpace: "nowrap" }}>
                                <button onClick={() => onEdit(bg)} style={{
                                    padding: "5px 12px", borderRadius: "6px", border: "1px solid #bfdbfe",
                                    background: "#eff6ff", color: "#2563eb", cursor: "pointer",
                                    fontSize: "12px", fontWeight: 500, marginRight: "6px",
                                }}>Sửa</button>
                                <button onClick={() => onDelete(bg)} style={{
                                    padding: "5px 12px", borderRadius: "6px", border: "1px solid #fecaca",
                                    background: "#fef2f2", color: "#dc2626", cursor: "pointer",
                                    fontSize: "12px", fontWeight: 500,
                                }}>Xóa</button>
                            </td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}