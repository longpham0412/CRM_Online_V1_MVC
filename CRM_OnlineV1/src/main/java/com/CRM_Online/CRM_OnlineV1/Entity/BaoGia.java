package com.CRM_Online.CRM_OnlineV1.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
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
@Table(name= "hd_baogia")
public class BaoGia {
    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private BigInteger id;
    @Column (name = "MaBaoGia", unique = true)
    private String maBaoGia;
    @ManyToOne
    @JoinColumn(name = "KhachHang_ID")
    private KhachHang khachHang;
    @Column(name ="TongTien")
    private BigDecimal tongTien;
    @Enumerated(EnumType.STRING)
    @Column(name = "TrangThai")
    private  TrangThaiBaoGia trangThai= TrangThaiBaoGia.Nhap;
    @OneToMany(mappedBy = "baoGia", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<BaoGiaChiTiet> chiTietList = new ArrayList<>();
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
