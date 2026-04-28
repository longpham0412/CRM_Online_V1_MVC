const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("vi-VN", {
        day: "2-digit", month: "2-digit", year: "numeric",
    });
};

const trangThaiConfig = {
    DangThucHien: { label: "Đang thực hiện", bg: "#dcfce7", color: "#16a34a" },
    TamDung:       { label: "Tạm dừng",       bg: "#fef3c7", color: "#d97706" },
    ThanhLy:       { label: "Thanh lý",        bg: "#fee2e2", color: "#dc2626" },
};

export default function HopDongList({ danhSach, onEdit, onDelete, onDetail }) {
    if (danhSach.length === 0) {
        return (
            <div style={{
                textAlign: "center", padding: "60px 0", color: "#bbb",
                border: "1px dashed #e0e0e0", borderRadius: "10px", fontSize: "15px",
            }}>
                Không tìm thấy hợp đồng nào
            </div>
        );
    }

    const cols = ["#", "Mã HĐ", "Khách hàng", "Ngày ký", "Thời hạn", "Trạng thái", "Ngày tạo", "Thao tác"];

    return (
        <div style={{ overflowX: "auto", borderRadius: "10px", border: "1px solid #eef0f4" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                <thead>
                <tr style={{ background: "#f7f8fa" }}>
                    {cols.map((col) => (
                        <th key={col} style={{
                            padding: "12px 14px", textAlign: "left", fontWeight: 600,
                            color: "#666", fontSize: "13px", whiteSpace: "nowrap",
                            borderBottom: "1px solid #eef0f4",
                        }}>
                            {col}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {danhSach.map((hd, index) => {
                    const tt = trangThaiConfig[hd.trangThai] ?? { label: hd.trangThai, bg: "#f1f5f9", color: "#64748b" };
                    const isNearExpiry = hd.thoiHan && (() => {
                        const diff = (new Date(hd.thoiHan) - new Date()) / (1000 * 60 * 60 * 24);
                        return diff >= 0 && diff <= 30;
                    })();

                    return (
                        <tr key={hd.id}
                            style={{ borderBottom: "1px solid #f5f5f5", background: "#fff", cursor: "pointer" }}
                            onMouseEnter={e => e.currentTarget.style.background = "#f8faff"}
                            onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                        >
                            <td style={{ padding: "11px 14px", color: "#bbb" }}>{index + 1}</td>
                            <td style={{ padding: "11px 14px" }}>
                                <span
                                    onClick={() => onDetail && onDetail(hd)}
                                    style={{ fontWeight: 600, color: "#2563eb", cursor: "pointer", textDecoration: "underline" }}
                                >
                                    {hd.maHopDong}
                                </span>
                            </td>
                            <td style={{ padding: "11px 14px", fontWeight: 500 }}>
                                {hd.khachHang?.tenKhachHang ?? "—"}
                                <div style={{ fontSize: "12px", color: "#999", fontWeight: 400 }}>
                                    {hd.khachHang?.maKhachHang}
                                </div>
                            </td>
                            <td style={{ padding: "11px 14px", color: "#555", whiteSpace: "nowrap" }}>
                                {formatDate(hd.ngayKy)}
                            </td>
                            <td style={{ padding: "11px 14px", whiteSpace: "nowrap" }}>
                                <span style={{ color: isNearExpiry ? "#d97706" : "#555", fontWeight: isNearExpiry ? 600 : 400 }}>
                                    {formatDate(hd.thoiHan)}
                                </span>
                                {isNearExpiry && (
                                    <span style={{
                                        marginLeft: "6px", fontSize: "11px", padding: "1px 6px",
                                        background: "#fef3c7", color: "#d97706", borderRadius: "10px", fontWeight: 500,
                                    }}>
                                        Sắp hết hạn
                                    </span>
                                )}
                            </td>
                            <td style={{ padding: "11px 14px" }}>
                                <span style={{
                                    display: "inline-block", padding: "3px 10px", borderRadius: "20px",
                                    fontSize: "12px", fontWeight: 500,
                                    background: tt.bg, color: tt.color,
                                }}>
                                    {tt.label}
                                </span>
                            </td>
                            <td style={{ padding: "11px 14px", color: "#999", whiteSpace: "nowrap" }}>
                                {formatDate(hd.createdAt)}
                            </td>
                            <td style={{ padding: "11px 14px", whiteSpace: "nowrap" }}>
                                <button onClick={() => onEdit(hd)} style={{
                                    padding: "5px 12px", borderRadius: "6px", border: "1px solid #bfdbfe",
                                    background: "#eff6ff", color: "#2563eb", cursor: "pointer",
                                    fontSize: "12px", fontWeight: 500, marginRight: "6px",
                                }}>
                                    Sửa
                                </button>
                                <button onClick={() => onDelete(hd)} style={{
                                    padding: "5px 12px", borderRadius: "6px", border: "1px solid #fecaca",
                                    background: "#fef2f2", color: "#dc2626", cursor: "pointer",
                                    fontSize: "12px", fontWeight: 500,
                                }}>
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}