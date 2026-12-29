package com.crm.controller;

import com.crm.entity.Customer;
import com.crm.entity.Order;
import com.crm.entity.Production;
import com.crm.repository.ConsultationRepository;
import com.crm.repository.CustomerRepository;
import com.crm.repository.OrderRepository;
import com.crm.repository.ProductionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final CustomerRepository customerRepository;
    private final OrderRepository orderRepository;
    private final ProductionRepository productionRepository;
    private final ConsultationRepository consultationRepository;

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        List<Customer> customers = customerRepository.findAll();
        List<Order> orders = orderRepository.findAll();
        List<Production> productions = productionRepository.findAll();

        BigDecimal totalRevenue = orders.stream()
                .filter(o -> !"CANCELLED".equals(o.getStatus()))
                .map(o -> o.getTotalAmount() == null ? BigDecimal.ZERO : o.getTotalAmount())
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        int totalProduced = productions.stream().mapToInt(p -> p.getProducedQty() == null ? 0 : p.getProducedQty()).sum();
        int totalDefects = productions.stream().mapToInt(p -> p.getDefectQty() == null ? 0 : p.getDefectQty()).sum();
        double defectRate = totalProduced == 0 ? 0.0 : Math.round((totalDefects * 10000.0 / totalProduced)) / 100.0;

        // 월별 매출
        DateTimeFormatter ym = DateTimeFormatter.ofPattern("yyyy-MM");
        Map<String, BigDecimal> monthlyMap = new TreeMap<>();
        for (Order o : orders) {
            if (!"CANCELLED".equals(o.getStatus()) && o.getOrderDate() != null) {
                String key = o.getOrderDate().format(ym);
                monthlyMap.merge(key, o.getTotalAmount() == null ? BigDecimal.ZERO : o.getTotalAmount(), BigDecimal::add);
            }
        }
        List<Map<String, Object>> monthlySales = monthlyMap.entrySet().stream()
                .map(e -> Map.<String, Object>of("month", e.getKey(), "revenue", e.getValue()))
                .toList();

        // 등급별 고객 수
        Map<String, Long> gradeCounts = customers.stream()
                .collect(Collectors.groupingBy(c -> c.getGrade() == null ? "SILVER" : c.getGrade(), Collectors.counting()));
        List<Map<String, Object>> customerGrades = gradeCounts.entrySet().stream()
                .map(e -> Map.<String, Object>of("grade", e.getKey(), "count", e.getValue()))
                .toList();

        // 라인별 생산/불량률
        Map<String, List<Production>> byLine = productions.stream()
                .collect(Collectors.groupingBy(Production::getLineName));
        List<Map<String, Object>> lineStats = byLine.entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .map(e -> {
                    int prod = e.getValue().stream().mapToInt(Production::getProducedQty).sum();
                    int def = e.getValue().stream().mapToInt(Production::getDefectQty).sum();
                    double rate = prod == 0 ? 0.0 : Math.round((def * 10000.0 / prod)) / 100.0;
                    return Map.<String, Object>of("line", e.getKey(), "produced", prod, "defects", def, "defectRate", rate);
                })
                .toList();

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("totalCustomers", customers.size());
        res.put("totalOrders", orders.size());
        res.put("totalRevenue", totalRevenue);
        res.put("defectRate", defectRate);
        res.put("totalConsultations", consultationRepository.count());
        res.put("monthlySales", monthlySales);
        res.put("customerGrades", customerGrades);
        res.put("lineStats", lineStats);
        return res;
    }
}
