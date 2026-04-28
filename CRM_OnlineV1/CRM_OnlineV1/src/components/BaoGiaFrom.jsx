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

const formatMoney = (val) => {
    if (!val && val !== 0) return "0 ₫";
    return Number(val).toLocaleString("vi-VN") + " ₫";
};

export default function BaoGiaForm({ baoGia, onClose, onSaved }) {
    const isEdit = !!baoGia?.id;

    const [form, setForm] = useState({
        maBaoGia: "",
        khachHangId: "",
        trangThai: "Nhap",
    });

    const [chiTiet, setChiTiet] = useState([
        { sanPhamId: "", soLuong: 1, donGia: "" },
    ]);

    const [danhSachKH, setDanhSachKH]   = useState([]);
    const [danhSachSP, setDanhSachSP]   = useState([]);
    const [loading, setLoading]          = useState(false);
    const [error, setError]              = useState(null);

    useEffect(() => {
        fetch("/api/khachhang").then(r => r.json()).then(setDanhSachKH).catch(() => {});
        fetch("/api/sanpham").then(r => r.json()).then(setDanhSachSP).catch(() => {});
    }, []);

    useEffect(() => {
        if (baoGia) {
            setForm({
                maBaoGia:    baoGia.maBaoGia   ?? "",
                khachHangId: baoGia.khachHang?.id ?? "",
                trangThai:   baoGia.trangThai   ?? "Nhap",
            });
            if (baoGia.chiTietList?.length > 0) {
                setChiTiet(baoGia.chiTietList.map(ct => ({
                    sanPhamId: ct.sanPham?.id ?? "",
                    soLuong:   ct.soLuong ?? 1,
                    donGia:    ct.donGia  ?? "",
                })));
            }
        }
    }, [baoGia]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleChiTietChange = (index, field, value) => {
        setChiTiet(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            // Tự điền đơn giá khi chọn sản phẩm
            if (field === "sanPhamId") {
                const sp = danhSachSP.find(s => String(s.id) === String(value));
                if (sp) updated[index].donGia = sp.giaBan ?? "";
            }
            return updated;
        });
    };

    const addRow = () => setChiTiet(prev => [...prev, { sanPhamId: "", soLuong: 1, donGia: "" }]);
    const removeRow = (index) => setChiTiet(prev => prev.filter((_, i) => i !== index));

    const tongTien = chiTiet.reduce((sum, ct) => {
        return sum + (parseFloat(ct.donGia) || 0) * (parseInt(ct.soLuong) || 0);
    }, 0);

    const handleSubmit = async () => {
        if (!form.maBaoGia || !form.khachHangId) {
            setError("Vui lòng nhập Mã báo giá và chọn Khách hàng.");
            return;
        }
        if (chiTiet.some(ct => !ct.sanPhamId)) {
            setError("Vui lòng chọn sản phẩm cho tất cả các dòng chi tiết.");
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const url    = isEdit ? `/api/baogias/${baoGia.id}` : "/api/baogias";
            const method = isEdit ? "PUT" : "POST";
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    maBaoGia:  form.maBaoGia,
                    khachHang: { id: form.khachHangId },
                    trangThai: form.trangThai,
                    tongTien,
                    chiTietList: chiTiet.map(ct => ({
                        sanPham:  { id: ct.sanPhamId },
                        soLuong:  parseInt(ct.soLuong) || 0,
                        donGia:   parseFloat(ct.donGia) || 0,
                    })),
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
                background: "#fff", borderRadius: "14px", width: "680px",
                maxHeight: "92vh", overflowY: "auto", boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            }}>
                {/* Header */}
                <div style={{
                    padding: "18px 24px", borderBottom: "1px solid #f0f0f0",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    position: "sticky", top: 0, background: "#fff", zIndex: 1,
                }}>
                    <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 600, color: "#1a1a2e" }}>
                        {isEdit ? "✏️ Sửa báo giá" : "➕ Tạo báo giá mới"}
                    </h2>
                    <button onClick={onClose} style={{
                        background: "none", border: "none", fontSize: "20px",
                        cursor: "pointer", color: "#aaa", lineHeight: 1,
                    }}>✕</button>
                </div>

                {/* Body */}
                <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                    {error && (
                        <div style={{
                            background: "#fdecea", border: "1px solid #f5c6cb",
                            borderRadius: "8px", padding: "10px 14px", color: "#c0392b", fontSize: "13px",
                        }}>⚠️ {error}</div>
                    )}

                    {/* Thông tin chung */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                        <div>
                            <label style={labelStyle}>Mã báo giá *</label>
                            <input style={inputStyle} name="maBaoGia" value={form.maBaoGia}
                                   onChange={handleChange} placeholder="VD: BG-2025-001" />
                        </div>
                        <div>
                            <label style={labelStyle}>Trạng thái</label>
                            <select name="trangThai" value={form.trangThai} onChange={handleChange}
                                    style={{ ...inputStyle, cursor: "pointer" }}>
                                <option value="Nhap">Nháp</option>
                                <option value="DaGui">Đã gửi</option>
                                <option value="ChapNhan">Chấp nhận</option>
                                <option value="TuChoi">Từ chối</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={labelStyle}>Khách hàng *</label>
                        <select name="khachHangId" value={form.khachHangId} onChange={handleChange}
                                style={{ ...inputStyle, cursor: "pointer" }}>
                            <option value="">-- Chọn khách hàng --</option>
                            {danhSachKH.map(kh => (
                                <option key={kh.id} value={kh.id}>
                                    {kh.tenKhachHang} ({kh.maKhachHang})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Chi tiết sản phẩm */}
                    <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                            <label style={{ ...labelStyle, marginBottom: 0 }}>Chi tiết sản phẩm</label>
                            <button onClick={addRow} style={{
                                padding: "4px 12px", borderRadius: "6px", border: "1px solid #bfdbfe",
                                background: "#eff6ff", color: "#2563eb", cursor: "pointer",
                                fontSize: "12px", fontWeight: 500,
                            }}>+ Thêm dòng</button>
                        </div>

                        <div style={{ border: "1px solid #eef0f4", borderRadius: "8px", overflow: "hidden" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                                <thead>
                                <tr style={{ background: "#f7f8fa" }}>
                                    {["Sản phẩm", "Số lượng", "Đơn giá (VNĐ)", "Thành tiền", ""].map(col => (
                                        <th key={col} style={{
                                            padding: "9px 12px", textAlign: "left", fontWeight: 600,
                                            color: "#666", fontSize: "12px", borderBottom: "1px solid #eef0f4",
                                        }}>{col}</th>
                                    ))}
                                </tr>
                                </thead>
                                <tbody>
                                {chiTiet.map((ct, i) => {
                                    const thanh = (parseFloat(ct.donGia) || 0) * (parseInt(ct.soLuong) || 0);
                                    return (
                                        <tr key={i} style={{ borderBottom: "1px solid #f5f5f5" }}>
                                            <td style={{ padding: "8px 10px", minWidth: "180px" }}>
                                                <select value={ct.sanPhamId}
                                                        onChange={e => handleChiTietChange(i, "sanPhamId", e.target.value)}
                                                        style={{ ...inputStyle, padding: "6px 8px", fontSize: "13px" }}>
                                                    <option value="">-- Chọn SP --</option>
                                                    {danhSachSP.map(sp => (
                                                        <option key={sp.id} value={sp.id}>{sp.tenSanPham}</option>
                                                    ))}
                                                </select>
                                            </td>
                                            <td style={{ padding: "8px 10px", width: "80px" }}>
                                                <input type="number" min="1" value={ct.soLuong}
                                                       onChange={e => handleChiTietChange(i, "soLuong", e.target.value)}
                                                       style={{ ...inputStyle, padding: "6px 8px", fontSize: "13px" }} />
                                            </td>
                                            <td style={{ padding: "8px 10px", width: "140px" }}>
                                                <input type="number" min="0" value={ct.donGia}
                                                       onChange={e => handleChiTietChange(i, "donGia", e.target.value)}
                                                       style={{ ...inputStyle, padding: "6px 8px", fontSize: "13px" }}
                                                       placeholder="0" />
                                            </td>
                                            <td style={{ padding: "8px 10px", fontWeight: 500, whiteSpace: "nowrap", color: "#2563eb" }}>
                                                {formatMoney(thanh)}
                                            </td>
                                            <td style={{ padding: "8px 10px" }}>
                                                {chiTiet.length > 1 && (
                                                    <button onClick={() => removeRow(i)} style={{
                                                        background: "none", border: "none", color: "#dc2626",
                                                        cursor: "pointer", fontSize: "16px", padding: "2px",
                                                    }}>✕</button>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                                </tbody>
                            </table>
                        </div>

                        {/* Tổng tiền */}
                        <div style={{
                            display: "flex", justifyContent: "flex-end", alignItems: "center",
                            gap: "12px", marginTop: "10px",
                        }}>
                            <span style={{ fontSize: "14px", color: "#555", fontWeight: 500 }}>Tổng tiền:</span>
                            <span style={{ fontSize: "18px", fontWeight: 700, color: "#2563eb" }}>
                                {formatMoney(tongTien)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    padding: "14px 24px", borderTop: "1px solid #f0f0f0",
                    display: "flex", justifyContent: "flex-end", gap: "10px",
                    position: "sticky", bottom: 0, background: "#fff",
                }}>
                    <button onClick={onClose} style={{
                        padding: "9px 20px", borderRadius: "8px", border: "1px solid #dde1e7",
                        background: "#fff", cursor: "pointer", fontSize: "14px", color: "#555",
                    }}>Hủy</button>
                    <button onClick={handleSubmit} disabled={loading} style={{
                        padding: "9px 24px", borderRadius: "8px", border: "none",
                        background: loading ? "#aaa" : "#2563eb", color: "#fff",
                        cursor: loading ? "not-allowed" : "pointer", fontSize: "14px", fontWeight: 500,
                    }}>
                        {loading ? "Đang lưu..." : isEdit ? "Cập nhật" : "Tạo báo giá"}
                    </button>
                </div>
            </div>
        </div>
    );
}