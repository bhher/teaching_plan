package com.healthcare.patient.config;
import com.healthcare.patient.entity.Patient;import com.healthcare.patient.repository.PatientRepository;
import lombok.RequiredArgsConstructor;import org.springframework.boot.CommandLineRunner;import org.springframework.stereotype.Component;
import java.time.LocalDate;
@Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
  private final PatientRepository repo;
  @Override public void run(String... args){
    if(repo.findByMemberId(3L).isPresent()) return;
    repo.save(Patient.builder().memberId(3L).name("이환자").phone("010-0000-0003").birthDate(LocalDate.of(1990,5,12))
      .gender("F").bloodType("A+").allergies("페니실린").medicalHistory("고혈압 가족력").medications("없음")
      .guardianName("이보호").guardianPhone("010-1111-2222").build());
  }
}