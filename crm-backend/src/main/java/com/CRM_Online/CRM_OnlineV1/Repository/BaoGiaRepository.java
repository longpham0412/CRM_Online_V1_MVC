package com.CRM_Online.CRM_OnlineV1.Repository;

import com.CRM_Online.CRM_OnlineV1.Entity.BaoGia;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigInteger;
import java.util.List;

@Repository
public interface BaoGiaRepository extends JpaRepository<BaoGia, BigInteger> {

    BaoGia findByMaBaoGia(String maBaoGia);

    // Lấy toàn bộ báo giá của một khách hàng cụ thể
    List<BaoGia> findByKhachHangId(BigInteger khachHangId);
}