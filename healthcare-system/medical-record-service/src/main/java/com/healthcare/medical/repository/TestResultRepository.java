package com.healthcare.medical.repository;
import com.healthcare.medical.entity.TestResult;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface TestResultRepository extends JpaRepository<TestResult,Long>{
  Page<TestResult> findByPatientMemberId(Long id, Pageable p);
}