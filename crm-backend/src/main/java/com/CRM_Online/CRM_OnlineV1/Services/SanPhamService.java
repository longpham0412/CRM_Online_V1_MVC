package com.CRM_Online.CRM_OnlineV1.Services;

import com.CRM_Online.CRM_OnlineV1.Entity.SanPham;
import com.CRM_Online.CRM_OnlineV1.Repository.SanPhamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SanPhamService {

    @Autowired
    private SanPhamRepository sanPhamRepository;

    // Lấy tất cả sản phẩm
    public List<SanPham> getAllSanPham() {
        return sanPhamRepository.findAll();
    }

    // Lấy sản phẩm theo ID
    public Optional<SanPham> getSanPhamById(Integer id) {
        return sanPhamRepository.findById(id);
    }

    // Thêm mới hoặc Cập nhật sản phẩm
    public SanPham saveSanPham(SanPham sanPham) {
        return sanPhamRepository.save(sanPham);
    }

    // Xóa sản phẩm
    public void deleteSanPham(Integer id) {
        sanPhamRepository.deleteById(id);
    }
}