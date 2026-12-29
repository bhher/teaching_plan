package com.healthcare.domain.appointment.dto;
import com.healthcare.domain.appointment.entity.Appointment; import java.time.*;
public class AppointmentDtos {
  public record CreateRequest(Long patientId,String patientName,Long doctorId,Long doctorMemberId,String doctorName,
    Long departmentId,String departmentName,LocalDate appointmentDate,LocalTime appointmentTime,String reason){}
  public record StatusRequest(String status,String cancelReason){}
  public record AppointmentResponse(Long id,Long patientMemberId,Long patientId,String patientName,Long doctorMemberId,Long doctorId,String doctorName,
    Long departmentId,String departmentName,LocalDate appointmentDate,LocalTime appointmentTime,String status,String reason,String cancelReason){
    public static AppointmentResponse from(Appointment a){return new AppointmentResponse(a.getId(),a.getPatientMemberId(),a.getPatientId(),a.getPatientName(),
      a.getDoctorMemberId(),a.getDoctorId(),a.getDoctorName(),a.getDepartmentId(),a.getDepartmentName(),a.getAppointmentDate(),a.getAppointmentTime(),
      a.getStatus().name(),a.getReason(),a.getCancelReason());}
  }
  public record StatsResponse(long todayCount,long completedCount,long requestedCount,long confirmedCount){}
}