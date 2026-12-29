package com.healthcare.appointment.service;
import com.healthcare.appointment.dto.AppointmentDtos.*;import com.healthcare.appointment.entity.Appointment;
import com.healthcare.appointment.exception.ApiException;import com.healthcare.appointment.repository.AppointmentRepository;
import com.healthcare.appointment.security.UserPrincipal;import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;import org.springframework.data.domain.*;
import org.springframework.http.*;import org.springframework.stereotype.Service;import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;import java.time.LocalDate;import java.util.Map;
@Service @RequiredArgsConstructor
public class AppointmentAppService {
  private final AppointmentRepository repo; private final RestTemplate restTemplate;
  @Value("${app.services.notification-url}") private String notificationUrl;
  @Transactional public AppointmentResponse create(UserPrincipal me, CreateRequest req){
    Appointment a=Appointment.builder().patientMemberId(me.memberId()).patientId(req.patientId()).patientName(req.patientName()!=null?req.patientName():me.name())
      .doctorId(req.doctorId()).doctorMemberId(req.doctorMemberId()).doctorName(req.doctorName())
      .departmentId(req.departmentId()).departmentName(req.departmentName())
      .appointmentDate(req.appointmentDate()).appointmentTime(req.appointmentTime()).reason(req.reason()).status(Appointment.Status.REQUESTED).build();
    Appointment saved=repo.save(a);
    notifyQuietly(me.memberId(),"예약 신청","진료 예약이 신청되었습니다: "+saved.getAppointmentDate()+" "+saved.getAppointmentTime(),"APPOINTMENT");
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
    notifyQuietly(a.getPatientMemberId(),"예약 상태 변경","예약 상태가 "+st+" 로 변경되었습니다.","APPOINTMENT");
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
  private void notifyQuietly(Long memberId,String title,String message,String type){
    try{
      HttpHeaders h=new HttpHeaders(); h.setContentType(MediaType.APPLICATION_JSON);
      restTemplate.postForEntity(notificationUrl+"/api/notifications/internal",
        new HttpEntity<>(Map.of("memberId",memberId,"title",title,"message",message,"type",type),h), Map.class);
    }catch(Exception ignored){}
  }
}