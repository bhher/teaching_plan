package com.healthcare.notification.repository;
import com.healthcare.notification.entity.Notification;import org.springframework.data.domain.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface NotificationRepository extends JpaRepository<Notification,Long>{
  Page<Notification> findByMemberIdOrderByCreatedAtDesc(Long memberId, Pageable p);
}