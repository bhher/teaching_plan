package com.healthcare.medical.repository;
import com.healthcare.medical.entity.MedicalRecord;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord,Long>{
  Page<MedicalRecord> findByPatientMemberId(Long id, Pageable p);
  Page<MedicalRecord> findByDoctorMemberId(Long id, Pageable p);
}