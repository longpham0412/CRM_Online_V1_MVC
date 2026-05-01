package com.CRM_Online.CRM_OnlineV1.Controllers;

import com.CRM_Online.CRM_OnlineV1.Entity.BaoGia;
import com.CRM_Online.CRM_OnlineV1.Services.BaoGiaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigInteger;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/bao-gia")
@CrossOrigin("*")
public class BaoGiaControllers {

    @Autowired
    private BaoGiaService baoGiaService;

    @GetMapping
    public List<BaoGia> getAll() {
        return baoGiaService.getAllBaoGia();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BaoGia> getById(@PathVariable BigInteger id) {
        Optional<BaoGia> baoGia = baoGiaService.getBaoGiaById(id);
        return baoGia.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public BaoGia create(@RequestBody BaoGia baoGia) {
        return baoGiaService.saveBaoGia(baoGia);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable BigInteger id) {
        baoGiaService.deleteBaoGia(id);
        return ResponseEntity.ok().build();
    }
}