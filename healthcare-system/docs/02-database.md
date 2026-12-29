# 02. 데이터베이스 설계

MySQL 8 · 서비스별 **스키마 분리** (조인 금지, REST로만 참조)

## 스키마

| 스키마 | 서비스 |
| --- | --- |
| healthcare_auth | auth-service |
| healthcare_patient | patient-service |
| healthcare_doctor | doctor-service |
| healthcare_appointment | appointment-service |
| healthcare_medical | medical-record-service |
| healthcare_notification | notification-service |

## 엔티티 요약

### healthcare_auth
- **Member**: id, email, password(hash), name, phone, role, status, createdAt, updatedAt

### healthcare_patient
- **Patient**: id, memberId, birthDate, gender, bloodType, address, allergy, medicalHistory, medications, createdAt, updatedAt
- **Guardian**: id, patientId, name, relation, phone

### healthcare_doctor
- **Department**: id, name, description, active
- **Doctor**: id, memberId, departmentId, licenseNo, specialty, bio, active
- **DoctorSchedule**: id, doctorId, dayOfWeek, startTime, endTime

### healthcare_appointment
- **Appointment**: id, patientMemberId, doctorId, departmentId, appointmentDate, appointmentTime, status(REQUESTED/CONFIRMED/CANCELLED/COMPLETED), reason, createdAt, updatedAt

### healthcare_medical
- **MedicalRecord**: id, appointmentId, patientMemberId, doctorId, visitDate, opinion, createdAt, updatedAt
- **Diagnosis**: id, medicalRecordId, code, name, description
- **Prescription**: id, medicalRecordId, prescribedAt, days
- **PrescriptionItem**: id, prescriptionId, drugName, dosage, frequency, days
- **MedicalTest**: id, medicalRecordId, testName, testDate
- **TestResult**: id, medicalTestId, itemName, value, unit, referenceRange, abnormal

### healthcare_notification
- **Notification**: id, memberId, type, title, message, readFlag, createdAt
- **Notice**: id, title, content, authorMemberId, createdAt, updatedAt

## 공통 컬럼

대부분의 테이블에 `id`(PK), `created_at`, `updated_at` 적용.

## 참조 규칙

- `memberId`, `doctorId`, `patientMemberId` 등은 **다른 DB의 논리 FK**
- 물리 FK 제약 없음 → 서비스 장애 격리
- 화면에서 이름 표시가 필요하면 해당 서비스 API를 추가 호출
