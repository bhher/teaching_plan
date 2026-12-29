package com.healthcare.domain.medical.repository;
import com.healthcare.domain.medical.entity.TestResult; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
public interface TestResultRepository extends JpaRepository<TestResult,Long>{
  Page<TestResult> findByPatientMemberId(Long id, Pageable p);
}