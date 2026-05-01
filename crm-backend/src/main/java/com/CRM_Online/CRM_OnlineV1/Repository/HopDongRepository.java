package com.CRM_Online.CRM_OnlineV1.Repository;

import com.CRM_Online.CRM_OnlineV1.Entity.HopDong;
import com.CRM_Online.CRM_OnlineV1.Entity.TrangThaiHopDong;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigInteger;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface HopDongRepository extends JpaRepository<HopDong, BigInteger> {

    HopDong findByMaHopDong(String maHopDong);

    List<HopDong> findByKhachHangId(BigInteger khachHangId);

    // Tìm các hợp đồng có thời hạn (ThoiHan) TRƯỚC một ngày cụ thể VÀ đang ở trạng thái Đang thực hiện
    // Hàm này rất hữu ích để làm Job cảnh báo hợp đồng sắp hết hạn
    List<HopDong> findByThoiHanBeforeAndTrangThai(LocalDate date, TrangThaiHopDong trangThai);
}