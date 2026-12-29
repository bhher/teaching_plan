package com.crm.config;

import com.crm.entity.Consultation;
import com.crm.entity.Customer;
import com.crm.entity.Order;
import com.crm.entity.Production;
import com.crm.repository.ConsultationRepository;
import com.crm.repository.CustomerRepository;
import com.crm.repository.OrderRepository;
import com.crm.repository.ProductionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final CustomerRepository customerRepository;
    private final OrderRepository orderRepository;
    private final ProductionRepository productionRepository;
    private final ConsultationRepository consultationRepository;

    @Override
    public void run(String... args) {
        if (customerRepository.count() > 0) {
            return;
        }

        List<Customer> customers = customerRepository.saveAll(List.of(
                Customer.builder().name("김민수").company("한빛전자").email("minsu@hanbit.co.kr").phone("010-1234-5678").grade("VIP").region("서울").status("ACTIVE").joinedDate(LocalDate.of(2025, 3, 12)).build(),
                Customer.builder().name("이서연").company("푸른물류").email("seoyeon@pureun.co.kr").phone("010-2345-6789").grade("GOLD").region("경기").status("ACTIVE").joinedDate(LocalDate.of(2025, 5, 20)).build(),
                Customer.builder().name("박지훈").company("스마트팩토리").email("jihoon@smartf.kr").phone("010-3456-7890").grade("VIP").region("부산").status("ACTIVE").joinedDate(LocalDate.of(2025, 7, 8)).build(),
                Customer.builder().name("최유진").company("그린에너지").email("yujin@greenen.co.kr").phone("010-4567-8901").grade("SILVER").region("대전").status("ACTIVE").joinedDate(LocalDate.of(2025, 9, 15)).build(),
                Customer.builder().name("정현우").company("네오테크").email("hyunwoo@neotech.kr").phone("010-5678-9012").grade("GOLD").region("인천").status("INACTIVE").joinedDate(LocalDate.of(2025, 11, 2)).build(),
                Customer.builder().name("강다은").company("미래소재").email("daeun@mirae.co.kr").phone("010-6789-0123").grade("BRONZE").region("대구").status("CHURNED").joinedDate(LocalDate.of(2026, 1, 18)).build()
        ));

        Customer c1 = customers.get(0);
        Customer c2 = customers.get(1);
        Customer c3 = customers.get(2);
        Customer c4 = customers.get(3);
        Customer c5 = customers.get(4);

        orderRepository.saveAll(List.of(
                Order.builder().customerId(c1.getId()).customerName(c1.getName()).productName("스마트 센서 A1").quantity(50).unitPrice(new BigDecimal("120000")).status("COMPLETED").orderDate(LocalDate.of(2026, 7, 10)).build(),
                Order.builder().customerId(c2.getId()).customerName(c2.getName()).productName("산업용 컨트롤러 B2").quantity(20).unitPrice(new BigDecimal("350000")).status("COMPLETED").orderDate(LocalDate.of(2026, 8, 14)).build(),
                Order.builder().customerId(c3.getId()).customerName(c3.getName()).productName("IoT 게이트웨이 C3").quantity(30).unitPrice(new BigDecimal("280000")).status("COMPLETED").orderDate(LocalDate.of(2026, 9, 22)).build(),
                Order.builder().customerId(c1.getId()).customerName(c1.getName()).productName("산업용 컨트롤러 B2").quantity(15).unitPrice(new BigDecimal("350000")).status("SHIPPED").orderDate(LocalDate.of(2026, 10, 18)).build(),
                Order.builder().customerId(c4.getId()).customerName(c4.getName()).productName("스마트 센서 A1").quantity(40).unitPrice(new BigDecimal("120000")).status("PROCESSING").orderDate(LocalDate.of(2026, 11, 5)).build(),
                Order.builder().customerId(c3.getId()).customerName(c3.getName()).productName("전력 모니터링 모듈 D4").quantity(25).unitPrice(new BigDecimal("420000")).status("COMPLETED").orderDate(LocalDate.of(2026, 11, 28)).build(),
                Order.builder().customerId(c5.getId()).customerName(c5.getName()).productName("IoT 게이트웨이 C3").quantity(10).unitPrice(new BigDecimal("280000")).status("PENDING").orderDate(LocalDate.of(2026, 12, 12)).build()
        ));

        productionRepository.saveAll(List.of(
                Production.builder().productName("스마트 센서 A1").lineName("라인-1").targetQty(500).producedQty(490).defectQty(8).status("COMPLETED").productionDate(LocalDate.of(2026, 12, 1)).build(),
                Production.builder().productName("산업용 컨트롤러 B2").lineName("라인-2").targetQty(300).producedQty(285).defectQty(12).status("COMPLETED").productionDate(LocalDate.of(2026, 12, 5)).build(),
                Production.builder().productName("IoT 게이트웨이 C3").lineName("라인-1").targetQty(400).producedQty(395).defectQty(5).status("COMPLETED").productionDate(LocalDate.of(2026, 12, 10)).build(),
                Production.builder().productName("전력 모니터링 모듈 D4").lineName("라인-3").targetQty(250).producedQty(210).defectQty(15).status("IN_PROGRESS").productionDate(LocalDate.of(2026, 12, 18)).build()
        ));

        consultationRepository.saveAll(List.of(
                Consultation.builder()
                        .customerId(c1.getId()).customerName(c1.getName())
                        .title("납기 일정 단축 요청")
                        .content("한빛전자 김민수 담당자님께서 12월 말 신규 공장 가동 일정에 맞춰 산업용 컨트롤러 B2 15대의 납기를 기존보다 3일 앞당겨 줄 수 있는지 문의하셨습니다. 추가 운송비는 부담 가능하며, 빠른 회신을 요청하셨습니다.")
                        .aiSummary("• 핵심 요청: 컨트롤러 B2 15대 납기 3일 단축 요청\n• 조건: 추가 운송비 고객 부담 가능\n• 후속 조치: 물류팀 확인 후 당일 회신 필요")
                        .sentiment("중립")
                        .consultedAt(LocalDateTime.now().minusDays(2))
                        .build(),
                Consultation.builder()
                        .customerId(c4.getId()).customerName(c4.getName())
                        .title("센서 초기 불량 교환 문의")
                        .content("그린에너지 최유진 대리님이 납품받은 스마트 센서 A1 40대 중 2대에서 전원 인가가 안 되는 초기 불량이 발생했다고 연락주셨습니다. 현장 테스트가 지연되고 있어 즉시 맞교환과 원인 분석 리포트를 요청하셨습니다.")
                        .aiSummary("• 핵심 이슈: 스마트 센서 A1 2대 전원 불량 발생\n• 요청 사항: 즉시 맞교환 및 불량 원인 분석 리포트\n• 후속 조치: 품질팀 접수 및 긴급 대체품 출고")
                        .sentiment("불만")
                        .consultedAt(LocalDateTime.now().minusDays(1))
                        .build()
        ));
    }
}
