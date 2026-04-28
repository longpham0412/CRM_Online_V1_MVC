package com.CRM_Online.CRM_OnlineV1.Services;

import com.CRM_Online.CRM_OnlineV1.Entity.KhachHang;
import com.CRM_Online.CRM_OnlineV1.Repository.KhachHangRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigInteger;
import java.util.List;
import java.util.Optional;

@Service
public class KhachHangService {

    @Autowired
    private KhachHangRepository khachHangRepository;

    public List<KhachHang> getAllKhachHang() {
        return khachHangRepository.findAll();
    }

    public Optional<KhachHang> getKhachHangById(BigInteger id) {
        return khachHangRepository.findById(id);
    }

    public KhachHang saveKhachHang(KhachHang khachHang) {
        return khachHangRepository.save(khachHang);
    }

    public void deleteKhachHang(BigInteger id) {
        khachHangRepository.deleteById(id);
    }
}