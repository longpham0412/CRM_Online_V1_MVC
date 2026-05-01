package com.CRM_Online.CRM_OnlineV1.Repository;

import com.CRM_Online.CRM_OnlineV1.Entity.KhachHang;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigInteger;
import java.util.List;

@Repository
public interface KhachHangRepository extends JpaRepository<KhachHang, BigInteger> {

    // Spring Data JPA tự động hiểu logic tìm kiếm qua tên hàm
    KhachHang findByMaKhachHang(String maKhachHang);

    // Tìm kiếm khách hàng theo tên (có chứa từ khóa, không phân biệt hoa thường)
    List<KhachHang> findByTenKhachHangContainingIgnoreCase(String tenKhachHang);

    // Tìm khách hàng theo số điện thoại
    KhachHang findBySoDienThoai(String soDienThoai);
}