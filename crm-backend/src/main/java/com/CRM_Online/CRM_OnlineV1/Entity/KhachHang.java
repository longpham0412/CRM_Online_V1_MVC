package com.CRM_Online.CRM_OnlineV1.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigInteger;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table( name = "kh_khachhang")
public class KhachHang {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private BigInteger id;
    @Column(name ="MaKhachHang",nullable = false,unique = true,length = 20)
    private String maKhachHang;
    @Column(name = "TenKhachHang", unique = true,nullable = false)
    private String tenKhachHang;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "LoaiKhachHang_Id")
    private LoaiKhachHang loaiKhachHang;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "TinhTrang_Id")
    private TinhTrangKhachHang tinhTrang;
    @Column(name = "NhanVienPhuTrach_Id")
    private Integer nhanVienPhuTrachId;
    @Column(name = "Email", length = 100)
    private String email;

    @Column(name = "SoDienThoai", length = 20)
    private String soDienThoai;

    @Column(name = "MaSoThue", length = 50)
    private String maSoThue;

    @Column(name = "IsDeleted")
    private Boolean isDeleted = false;

    @Column(name = "CreatedAt", updatable = false)
    private LocalDateTime createdAt;
    @Column(name = "UpdatedAt")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "khachHang", cascade = CascadeType.ALL)
    private List<BaoGia> danhSachBaoGia = new ArrayList<>();

    @OneToMany(mappedBy = "khachHang", cascade = CascadeType.ALL)
    private List<HopDong> danhSachHopDong = new ArrayList<>();

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (isDeleted == null) isDeleted = false;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

}
