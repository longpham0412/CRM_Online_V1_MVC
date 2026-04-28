package com.CRM_Online.CRM_OnlineV1.Controllers;

import com.CRM_Online.CRM_OnlineV1.Entity.SanPham;
import com.CRM_Online.CRM_OnlineV1.Services.SanPhamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/san-pham")
@CrossOrigin("*")
public class SanPhamControllers {

    @Autowired
    private SanPhamService sanPhamService;

    // API Lấy danh sách toàn bộ sản phẩm: GET /api/san-pham
    @GetMapping
    public List<SanPham> getAll() {
        return sanPhamService.getAllSanPham();
    }

    // API Lấy 1 sản phẩm theo ID: GET /api/san-pham/{id}
    @GetMapping("/{id}")
    public ResponseEntity<SanPham> getById(@PathVariable Integer id) {
        Optional<SanPham> sp = sanPhamService.getSanPhamById(id);
        return sp.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // API Thêm mới sản phẩm: POST /api/san-pham
    @PostMapping
    public SanPham create(@RequestBody SanPham sanPham) {
        return sanPhamService.saveSanPham(sanPham);
    }

    // API Xóa sản phẩm: DELETE /api/san-pham/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        sanPhamService.deleteSanPham(id);
        return ResponseEntity.ok().build();
    }
}