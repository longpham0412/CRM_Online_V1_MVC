package com.CRM_Online.CRM_OnlineV1.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigInteger;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table( name = "hd_hopdong")
public class HopDong {
   @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private BigInteger id;
    @Column(name = "MaHopDong",unique = true,nullable = false,length = 50)
    private String maHopDong;
    @ManyToOne
    @JoinColumn(name = "KhachHang_Id", nullable = false)
    private KhachHang khachHang;

    @Column(name = "NgayKy")
    private LocalDate ngayKy;

    @Column(name = "ThoiHan")
    private LocalDate thoiHan;

    @Enumerated(EnumType.STRING)
    @Column(name = "TrangThai")
    private TrangThaiHopDong trangThai = TrangThaiHopDong.DangThucHien;

    @Column(name = "CreatedAt", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "UpdatedAt")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

}
