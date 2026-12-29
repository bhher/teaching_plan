package com.healthcare.notification.config;
import com.healthcare.notification.entity.Notice;import com.healthcare.notification.repository.NoticeRepository;
import lombok.RequiredArgsConstructor;import org.springframework.boot.CommandLineRunner;import org.springframework.stereotype.Component;
@Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
  private final NoticeRepository repo;
  @Override public void run(String... args){
    if(repo.count()>0) return;
    repo.save(Notice.builder().title("병원 시스템 오픈 안내").content("환자 중심 종합 의료 관리 시스템이 오픈되었습니다.").published(true).build());
  }
}