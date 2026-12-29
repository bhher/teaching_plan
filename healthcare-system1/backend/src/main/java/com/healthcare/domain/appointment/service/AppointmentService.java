package com.healthcare.domain.appointment.service;
import com.healthcare.common.exception.ApiException; import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.appointment.dto.AppointmentDtos.*; import com.healthcare.domain.appointment.entity.Appointment;
import com.healthcare.domain.appointment.repository.AppointmentRepository;
import com.healthcare.domain.notification.service.NotifyService; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.http.HttpStatus; import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; import java.time.LocalDate;
@Service @RequiredArgsConstructor
public class AppointmentService {
  private final AppointmentRepository repo; private final NotifyService notifyService;
  @Transactional public AppointmentResponse create(UserPrincipal me, CreateRequest req){
    Appointment a=Appointment.builder().patientMemberId(me.memberId()).patientId(req.patientId())
      .patientName(req.patientName()!=null?req.patientName():me.name())
      .doctorId(req.doctorId()).doctorMemberId(req.doctorMemberId()).doctorName(req.doctorName())
      .departmentId(req.departmentId()).departmentName(req.departmentName())
      .appointmentDate(req.appointmentDate()).appointmentTime(req.appointmentTime()).reason(req.reason())
      .status(Appointment.Status.REQUESTED).build();
    Appointment saved=repo.save(a);
    notifyService.create(me.memberId(),"예약 신청","진료 예약이 신청되었습니다: "+saved.getAppointmentDate()+" "+saved.getAppointmentTime(),"APPOINTMENT");
    return AppointmentResponse.from(saved);
  }
  @Transactional public AppointmentResponse updateStatus(Long id, UserPrincipal me, StatusRequest req){
    Appointment a=repo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"예약을 찾을 수 없습니다."));
    Appointment.Status st=Appointment.Status.valueOf(req.status().toUpperCase());
    if("PATIENT".equals(me.role()) && !a.getPatientMemberId().equals(me.memberId()))
      throw new ApiException(HttpStatus.FORBIDDEN,"본인 예약만 변경할 수 있습니다.");
    if("DOCTOR".equals(me.role()) && a.getDoctorMemberId()!=null && !a.getDoctorMemberId().equals(me.memberId()))
      throw new ApiException(HttpStatus.FORBIDDEN,"담당 예약만 변경할 수 있습니다.");
    a.setStatus(st); if(req.cancelReason()!=null) a.setCancelReason(req.cancelReason());
    notifyService.create(a.getPatientMemberId(),"예약 상태 변경","예약 상태가 "+st+" 로 변경되었습니다.","APPOINTMENT");
    return AppointmentResponse.from(a);
  }
  @Transactional(readOnly=true) public Page<AppointmentResponse> mine(UserPrincipal me, Pageable p){
    if("DOCTOR".equals(me.role())) return repo.findByDoctorMemberId(me.memberId(),p).map(AppointmentResponse::from);
    if("ADMIN".equals(me.role())) return repo.findAll(p).map(AppointmentResponse::from);
    return repo.findByPatientMemberId(me.memberId(),p).map(AppointmentResponse::from);
  }
  @Transactional(readOnly=true) public Page<AppointmentResponse> all(String status, Pageable p){
    if(status==null||status.isBlank()) return repo.findAll(p).map(AppointmentResponse::from);
    return repo.findByStatus(Appointment.Status.valueOf(status.toUpperCase()),p).map(AppointmentResponse::from);
  }
  @Transactional(readOnly=true) public AppointmentResponse get(Long id){
    return AppointmentResponse.from(repo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"예약을 찾을 수 없습니다.")));
  }
  @Transactional(readOnly=true) public StatsResponse stats(){
    LocalDate today=LocalDate.now();
    return new StatsResponse(repo.countByAppointmentDate(today), repo.countByStatus(Appointment.Status.COMPLETED),
      repo.countByStatus(Appointment.Status.REQUESTED), repo.countByStatus(Appointment.Status.CONFIRMED));
  }
}