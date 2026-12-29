package com.healthcare.domain.doctor.repository;
import com.healthcare.domain.doctor.entity.Doctor; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface DoctorRepository extends JpaRepository<Doctor,Long>{
  Optional<Doctor> findByMemberId(Long memberId);
  Page<Doctor> findByNameContainingIgnoreCaseOrSpecialtyContainingIgnoreCase(String n,String s,Pageable p);
  Page<Doctor> findByDepartmentId(Long departmentId, Pageable p);
}