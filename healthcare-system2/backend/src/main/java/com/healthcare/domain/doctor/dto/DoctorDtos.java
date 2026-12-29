package com.healthcare.domain.doctor.dto;

import com.healthcare.domain.doctor.entity.*;

public class DoctorDtos {
    public record DepartmentRequest(String name, String description) {}

    public record DepartmentResponse(Long id, String name, String description) {
        public static DepartmentResponse from(Department d) {
            return new DepartmentResponse(d.getId(), d.getName(), d.getDescription());
        }
    }

    public record DoctorRequest(String name, String phone, String specialty, String bio,
                                String availableHours, Long departmentId) {}

    public record DoctorResponse(Long id, Long memberId, String name, String phone, String specialty,
                                 String bio, String availableHours, Long departmentId,
                                 String departmentName, String photoUrl) {
        public static DoctorResponse from(Doctor d) {
            return new DoctorResponse(
                    d.getId(), d.getMemberId(), d.getName(), d.getPhone(), d.getSpecialty(),
                    d.getBio(), d.getAvailableHours(), d.getDepartmentId(), d.getDepartmentName(),
                    d.getPhotoUrl());
        }
    }
}
