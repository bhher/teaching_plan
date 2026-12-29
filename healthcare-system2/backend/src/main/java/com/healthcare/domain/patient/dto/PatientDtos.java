package com.healthcare.domain.patient.dto;
import com.healthcare.domain.patient.entity.Patient; import java.time.LocalDate;
public class PatientDtos {
  public record UpsertRequest(String name,String phone,LocalDate birthDate,String gender,String bloodType,
    String allergies,String medicalHistory,String medications,String guardianName,String guardianPhone){}
  public record PatientResponse(Long id,Long memberId,String name,String phone,LocalDate birthDate,String gender,String bloodType,
    String allergies,String medicalHistory,String medications,String guardianName,String guardianPhone){
    public static PatientResponse from(Patient p){return new PatientResponse(p.getId(),p.getMemberId(),p.getName(),p.getPhone(),
      p.getBirthDate(),p.getGender(),p.getBloodType(),p.getAllergies(),p.getMedicalHistory(),p.getMedications(),p.getGuardianName(),p.getGuardianPhone());}
  }
}