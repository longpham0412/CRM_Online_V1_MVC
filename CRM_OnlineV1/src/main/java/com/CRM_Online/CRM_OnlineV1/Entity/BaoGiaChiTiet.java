package com.CRM_Online.CRM_OnlineV1.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.math.BigInteger;

@Data
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table( name = "hd_baogia_chitiet")
public class BaoGiaChiTiet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private BigInteger id;
    @ManyToOne
    @JoinColumn(name = "BaoGia_Id",nullable = false)
    private BaoGia baoGia;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "SanPham_Id", nullable = false)
    private SanPham sanPham;
    @Column(name = "SoLuong",nullable = false)
    private Integer soLuong;
    @Column(name = "DonGia", nullable = false)
    private BigDecimal donGia;


}
