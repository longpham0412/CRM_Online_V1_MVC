import { useState, useEffect } from "react";

const inputStyle = {
    width: "100%",
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid #dde1e7",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    background: "#fff",
    color: "#1a1a2e",
    transition: "border-color 0.2s",
};

const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 500,
    color: "#555",
    marginBottom: "5px",
};

export default function HopDongForm({ hopDong, onClose, onSaved }) {
    const isEdit = !!hopDong?.id;

    const [form, setForm] = useState({
        maHopDong: "",
        khachHangId: "",
        ngayKy: "",
        thoiHan: "",
        trangThai: "DangThucHien",
    });

    const [danhSachKH, setDanhSachKH] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("/api/khachhang")
            .then((res) => res.json())
            .then((data) => setDanhSachKH(data))
            .catch(() => {});
    }, []);

    useEffect(() => {
        if (hopDong) {
            setForm({
                maHopDong: hopDong.maHopDong ?? "",
                khachHangId: hopDong.khachHang?.id ?? "",
                ngayKy: hopDong.ngayKy ?? "",
                thoiHan: hopDong.thoiHan ?? "",
                trangThai: hopDong.trangThai ?? "DangThucHien",
            });
        }
    }, [hopDong]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        if (!form.maHopDong || !form.khachHangId) {
            setError("Vui lòng nhập Mã hợp đồng và chọn Khách hàng.");
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const url = isEdit ? `/api/hopdong/${hopDong.id}` : "/api/hopdong";
            const method = isEdit ? "PUT" : "POST";
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    maHopDong: form.maHopDong,
                    khachHang: { id: form.khachHangId },
                    ngayKy: form.ngayKy || null,
                    thoiHan: form.thoiHan || null,
                    trangThai: form.trangThai,
                }),
            });
            if (!res.ok) throw new Error("Lưu thất bại");
            onSaved();
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
            display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
        }}>
            <div style={{
                background: "#fff", borderRadius: "14px", width: "520px",
                maxHeight: "90vh", overflowY: "auto", boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            }}>
                {/* Header */}
                <div style={{
                    padding: "18px 24px", borderBottom: "1px solid #f0f0f0",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                    <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 600, color: "#1a1a2e" }}>
                        {isEdit ? "✏️ Sửa hợp đồng" : "➕ Thêm hợp đồng mới"}
                    </h2>
                    <button onClick={onClose} style={{
                        background: "none", border: "none", fontSize: "20px",
                        cursor: "pointer", color: "#aaa", lineHeight: 1,
                    }}>✕</button>
                </div>

                {/* Body */}
                <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    {error && (
                        <div style={{
                            background: "#fdecea", border: "1px solid #f5c6cb",
                            borderRadius: "8px", padding: "10px 14px", color: "#c0392b", fontSize: "13px",
                        }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                        <div>
                            <label style={labelStyle}>Mã hợp đồng *</label>
                            <input
                                style={inputStyle}
                                name="maHopDong"
                                value={form.maHopDong}
                                onChange={handleChange}
                                placeholder="VD: HD-2025-001"
                            />
                        </div>
                        <div>
                            <label style={labelStyle}>Trạng thái</label>
                            <select
                                name="trangThai"
                                value={form.trangThai}
                                onChange={handleChange}
                                style={{ ...inputStyle, cursor: "pointer" }}
                            >
                                <option value="DangThucHien">Đang thực hiện</option>
                                <option value="TamDung">Tạm dừng</option>
                                <option value="ThanhLy">Thanh lý</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={labelStyle}>Khách hàng *</label>
                        <select
                            name="khachHangId"
                            value={form.khachHangId}
                            onChange={handleChange}
                            style={{ ...inputStyle, cursor: "pointer" }}
                        >
                            <option value="">-- Chọn khách hàng --</option>
                            {danhSachKH.map((kh) => (
                                <option key={kh.id} value={kh.id}>
                                    {kh.tenKhachHang} ({kh.maKhachHang})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                        <div>
                            <label style={labelStyle}>Ngày ký</label>
                            <input
                                style={inputStyle}
                                name="ngayKy"
                                type="date"
                                value={form.ngayKy}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label style={labelStyle}>Thời hạn (ngày hết hạn)</label>
                            <input
                                style={inputStyle}
                                name="thoiHan"
                                type="date"
                                value={form.thoiHan}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    padding: "14px 24px", borderTop: "1px solid #f0f0f0",
                    display: "flex", justifyContent: "flex-end", gap: "10px",
                }}>
                    <button onClick={onClose} style={{
                        padding: "9px 20px", borderRadius: "8px", border: "1px solid #dde1e7",
                        background: "#fff", cursor: "pointer", fontSize: "14px", color: "#555",
                    }}>
                        Hủy
                    </button>
                    <button onClick={handleSubmit} disabled={loading} style={{
                        padding: "9px 24px", borderRadius: "8px", border: "none",
                        background: loading ? "#aaa" : "#2563eb", color: "#fff",
                        cursor: loading ? "not-allowed" : "pointer", fontSize: "14px", fontWeight: 500,
                    }}>
                        {loading ? "Đang lưu..." : isEdit ? "Cập nhật" : "Thêm mới"}
                    </button>
                </div>
            </div>
        </div>
    );
}