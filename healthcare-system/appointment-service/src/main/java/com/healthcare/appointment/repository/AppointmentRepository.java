package com.healthcare.appointment.repository;
import com.healthcare.appointment.entity.Appointment;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;import java.util.List;
public interface AppointmentRepository extends JpaRepository<Appointment,Long>{
  Page<Appointment> findByPatientMemberId(Long id, Pageable p);
  Page<Appointment> findByDoctorMemberId(Long id, Pageable p);
  Page<Appointment> findByStatus(Appointment.Status status, Pageable p);
  List<Appointment> findByAppointmentDate(LocalDate date);
  long countByAppointmentDate(LocalDate date);
  long countByStatus(Appointment.Status status);
}