package com.healthcare.domain.appointment.repository;
import com.healthcare.domain.appointment.entity.Appointment; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
public interface AppointmentRepository extends JpaRepository<Appointment,Long>{
  Page<Appointment> findByPatientMemberId(Long id, Pageable p);
  Page<Appointment> findByDoctorMemberId(Long id, Pageable p);
  Page<Appointment> findByStatus(Appointment.Status status, Pageable p);
  long countByAppointmentDate(LocalDate date);
  long countByStatus(Appointment.Status status);
}