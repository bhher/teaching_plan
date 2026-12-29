package com.healthcare.domain.medical.dto;
import com.healthcare.domain.medical.entity.*; import java.time.LocalDate; import java.util.List;
public class MedicalDtos {
  public record RecordRequest(Long appointmentId,Long patientMemberId,Long patientId,String patientName,Long doctorId,String doctorName,LocalDate visitDate,String diagnosis,String opinion){}
  public record RecordResponse(Long id,Long appointmentId,Long patientMemberId,Long patientId,String patientName,Long doctorMemberId,Long doctorId,String doctorName,LocalDate visitDate,String diagnosis,String opinion){
    public static RecordResponse from(MedicalRecord r){return new RecordResponse(r.getId(),r.getAppointmentId(),r.getPatientMemberId(),r.getPatientId(),r.getPatientName(),r.getDoctorMemberId(),r.getDoctorId(),r.getDoctorName(),r.getVisitDate(),r.getDiagnosis(),r.getOpinion());}
  }
  public record ItemRequest(String medicineName,String dosage,String frequency,String durationDays){}
  public record PrescriptionRequest(Long medicalRecordId,Long patientMemberId,LocalDate prescribedDate,String notes,List<ItemRequest> items){}
  public record ItemResponse(Long id,String medicineName,String dosage,String frequency,String durationDays){}
  public record PrescriptionResponse(Long id,Long medicalRecordId,Long patientMemberId,Long doctorMemberId,LocalDate prescribedDate,String notes,List<ItemResponse> items){
    public static PrescriptionResponse from(Prescription p){return new PrescriptionResponse(p.getId(),p.getMedicalRecordId(),p.getPatientMemberId(),p.getDoctorMemberId(),p.getPrescribedDate(),p.getNotes(),
      p.getItems().stream().map(i->new ItemResponse(i.getId(),i.getMedicineName(),i.getDosage(),i.getFrequency(),i.getDurationDays())).toList());}
  }
  public record TestRequest(Long patientMemberId,String testName,LocalDate testDate,String resultValue,String referenceRange,String notes){}
  public record TestResponse(Long id,Long patientMemberId,Long doctorMemberId,String testName,LocalDate testDate,String resultValue,String referenceRange,String notes){
    public static TestResponse from(TestResult t){return new TestResponse(t.getId(),t.getPatientMemberId(),t.getDoctorMemberId(),t.getTestName(),t.getTestDate(),t.getResultValue(),t.getReferenceRange(),t.getNotes());}
  }
}