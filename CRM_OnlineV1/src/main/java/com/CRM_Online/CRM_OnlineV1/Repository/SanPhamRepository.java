package com.CRM_Online.CRM_OnlineV1.Repository;

import com.CRM_Online.CRM_OnlineV1.Entity.SanPham;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SanPhamRepository extends JpaRepository<SanPham, Integer> {

    SanPham findByMaSanPham(String maSanPham);
    List<SanPham> findByTrangThaiTrue();
}