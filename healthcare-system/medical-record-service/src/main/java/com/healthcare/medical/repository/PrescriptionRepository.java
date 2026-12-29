package com.healthcare.medical.repository;
import com.healthcare.medical.entity.Prescription;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface PrescriptionRepository extends JpaRepository<Prescription,Long>{
  Page<Prescription> findByPatientMemberId(Long id, Pageable p);
}