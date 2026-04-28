package com.CRM_Online.CRM_OnlineV1.Controllers;

import com.CRM_Online.CRM_OnlineV1.Entity.KhachHang;
import com.CRM_Online.CRM_OnlineV1.Services.KhachHangService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigInteger;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/khach-hang")
@CrossOrigin("*")
public class KhachHangControllers {

    @Autowired
    private KhachHangService khachHangService;

    @GetMapping
    public List<KhachHang> getAll() {
        return khachHangService.getAllKhachHang();
    }

    @GetMapping("/{id}")
    public ResponseEntity<KhachHang> getById(@PathVariable BigInteger id) {
        Optional<KhachHang> khachHang = khachHangService.getKhachHangById(id);
        return khachHang.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public KhachHang create(@RequestBody KhachHang khachHang) {
        return khachHangService.saveKhachHang(khachHang);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable BigInteger id) {
        khachHangService.deleteKhachHang(id);
        return ResponseEntity.ok().build();
    }
}