package com.healthcare.domain.notification.service;
import com.healthcare.common.exception.ApiException; import com.healthcare.common.security.UserPrincipal;
import com.healthcare.domain.notification.dto.NotifyDtos.*; import com.healthcare.domain.notification.entity.*;
import com.healthcare.domain.notification.repository.*; import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*; import org.springframework.http.HttpStatus; import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @RequiredArgsConstructor
public class NotifyService {
  private final NotificationRepository notiRepo; private final NoticeRepository noticeRepo;
  @Transactional public NotificationResponse create(Long memberId,String title,String message,String type){
    return NotificationResponse.from(notiRepo.save(Notification.builder().memberId(memberId).title(title).message(message).type(type).readFlag(false).build()));
  }
  @Transactional(readOnly=true) public Page<NotificationResponse> mine(UserPrincipal me, Pageable p){
    return notiRepo.findByMemberIdOrderByCreatedAtDesc(me.memberId(),p).map(NotificationResponse::from);
  }
  @Transactional public NotificationResponse markRead(Long id, UserPrincipal me){
    Notification n=notiRepo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"알림을 찾을 수 없습니다."));
    if(!n.getMemberId().equals(me.memberId()) && !"ADMIN".equals(me.role())) throw new ApiException(HttpStatus.FORBIDDEN,"권한이 없습니다.");
    n.setReadFlag(true); return NotificationResponse.from(n);
  }
  @Transactional public NoticeResponse createNotice(NoticeRequest req){
    return NoticeResponse.from(noticeRepo.save(Notice.builder().title(req.title()).content(req.content()).published(req.published()==null||req.published()).build()));
  }
  @Transactional public NoticeResponse updateNotice(Long id, NoticeRequest req){
    Notice n=noticeRepo.findById(id).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"공지를 찾을 수 없습니다."));
    if(req.title()!=null) n.setTitle(req.title()); if(req.content()!=null) n.setContent(req.content());
    if(req.published()!=null) n.setPublished(req.published()); return NoticeResponse.from(n);
  }
  @Transactional(readOnly=true) public java.util.List<NoticeResponse> publicNotices(){return noticeRepo.findByPublishedTrueOrderByCreatedAtDesc().stream().map(NoticeResponse::from).toList();}
  @Transactional(readOnly=true) public java.util.List<NoticeResponse> allNotices(){return noticeRepo.findAll().stream().map(NoticeResponse::from).toList();}
}