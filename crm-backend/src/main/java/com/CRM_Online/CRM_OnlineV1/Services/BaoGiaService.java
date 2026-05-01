package com.CRM_Online.CRM_OnlineV1.Services;

import com.CRM_Online.CRM_OnlineV1.Entity.BaoGia;
import com.CRM_Online.CRM_OnlineV1.Entity.BaoGiaChiTiet;
import com.CRM_Online.CRM_OnlineV1.Repository.BaoGiaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.List;
import java.util.Optional;

@Service
public class BaoGiaService {

    @Autowired
    private BaoGiaRepository baoGiaRepository;

    public List<BaoGia> getAllBaoGia() {
        return baoGiaRepository.findAll();
    }

    public Optional<BaoGia> getBaoGiaById(BigInteger id) {
        return baoGiaRepository.findById(id);
    }

    // Logic lưu Báo giá và tự động tính tổng tiền
    public BaoGia saveBaoGia(BaoGia baoGia) {
        BigDecimal tongTien = BigDecimal.ZERO;

        if (baoGia.getChiTietList() != null && !baoGia.getChiTietList().isEmpty()) {
            for (BaoGiaChiTiet chiTiet : baoGia.getChiTietList()) {
                // Ràng buộc quan hệ 2 chiều để JPA có thể lưu xuống DB
                chiTiet.setBaoGia(baoGia);

                // Tính thành tiền của từng dòng (Số lượng * Đơn giá)
                BigDecimal soLuong = new BigDecimal(chiTiet.getSoLuong());
                BigDecimal thanhTien = chiTiet.getDonGia().multiply(soLuong);

                // Cộng dồn vào tổng tiền
                tongTien = tongTien.add(thanhTien);
            }
        }

        baoGia.setTongTien(tongTien);
        return baoGiaRepository.save(baoGia);
    }

    public void deleteBaoGia(BigInteger id) {
        baoGiaRepository.deleteById(id);
    }
}