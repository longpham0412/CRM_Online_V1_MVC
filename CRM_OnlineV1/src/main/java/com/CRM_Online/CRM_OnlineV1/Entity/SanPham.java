package com.CRM_Online.CRM_OnlineV1.Entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
@Data
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "bh_sanpham")
public class SanPham {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Id")
    private int id;

    @Column(name = "LoaiSanPham_Id")
    private Integer loaiSanPham;

    @Column(name = "MaSP")
    private String maSanPham;

    @Column(name = "TenSP")
    private String tenSanPham;

    @Column(name = "DonVi")
    private String donVi;

    @Column(name = "GiaBan")
    private Double giaBan;

    @Column(name = "SoLuongTon")
    private int slTon;

    @Column(name = "TrangThai")
    private boolean trangThai= true;

    @Column(name = "CreatedAt", updatable = false)
    @CreationTimestamp
    private LocalDateTime createdAt;

    @Column(name = "UpdatedAt")
    @UpdateTimestamp
    private LocalDateTime updatedAt;


}