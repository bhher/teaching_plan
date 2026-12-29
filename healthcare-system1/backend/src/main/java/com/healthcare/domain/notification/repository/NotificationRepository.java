package com.healthcare.domain.notification.repository;
import com.healthcare.domain.notification.entity.Notification; import org.springframework.data.domain.*; import org.springframework.data.jpa.repository.JpaRepository;
public interface NotificationRepository extends JpaRepository<Notification,Long>{
  Page<Notification> findByMemberIdOrderByCreatedAtDesc(Long memberId, Pageable p);
}