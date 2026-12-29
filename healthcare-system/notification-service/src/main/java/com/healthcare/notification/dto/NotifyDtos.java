package com.healthcare.notification.dto;
import com.healthcare.notification.entity.*;
public class NotifyDtos {
  public record CreateNotification(Long memberId,String title,String message,String type){}
  public record NotificationResponse(Long id,Long memberId,String title,String message,String type,boolean readFlag,String createdAt){
    public static NotificationResponse from(Notification n){return new NotificationResponse(n.getId(),n.getMemberId(),n.getTitle(),n.getMessage(),n.getType(),n.isReadFlag(),n.getCreatedAt().toString());}
  }
  public record NoticeRequest(String title,String content,Boolean published){}
  public record NoticeResponse(Long id,String title,String content,boolean published,String createdAt){
    public static NoticeResponse from(Notice n){return new NoticeResponse(n.getId(),n.getTitle(),n.getContent(),n.isPublished(),n.getCreatedAt().toString());}
  }
}