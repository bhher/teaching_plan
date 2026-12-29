package com.healthcare.domain.patient.repository;
import com.healthcare.domain.patient.entity.Patient; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface PatientRepository extends JpaRepository<Patient,Long>{
  Optional<Patient> findByMemberId(Long memberId);
  Page<Patient> findByNameContainingIgnoreCase(String name, Pageable pageable);
}