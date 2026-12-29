package com.healthcare.doctor.config;
import com.healthcare.doctor.entity.*;import com.healthcare.doctor.repository.*;
import lombok.RequiredArgsConstructor;import org.springframework.boot.CommandLineRunner;import org.springframework.stereotype.Component;
@Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
  private final DepartmentRepository deptRepo; private final DoctorRepository doctorRepo;
  @Override public void run(String... args){
    Department internal=deptRepo.findByName("내과").orElseGet(()->deptRepo.save(Department.builder().name("내과").description("일반 내과 진료").build()));
    deptRepo.findByName("외과").orElseGet(()->deptRepo.save(Department.builder().name("외과").description("일반 외과 진료").build()));
    deptRepo.findByName("소아과").orElseGet(()->deptRepo.save(Department.builder().name("소아과").description("소아 진료").build()));
    if(doctorRepo.findByMemberId(2L).isEmpty()){
      doctorRepo.save(Doctor.builder().memberId(2L).name("김의사").phone("010-0000-0002").specialty("소화기내과")
        .bio("소화기 질환 전문의").availableHours("09:00-17:00").departmentId(internal.getId()).departmentName(internal.getName()).build());
    }
  }
}