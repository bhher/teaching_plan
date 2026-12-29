package com.crm.controller;

import com.crm.entity.Order;
import com.crm.repository.CustomerRepository;
import com.crm.repository.OrderRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;

    @GetMapping
    public List<Order> list(@RequestParam(required = false) Long customerId) {
        if (customerId != null) {
            return orderRepository.findByCustomerId(customerId);
        }
        return orderRepository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Order create(@Valid @RequestBody Order order) {
        order.setId(null);
        if (order.getCustomerName() == null || order.getCustomerName().isBlank()) {
            customerRepository.findById(order.getCustomerId())
                    .ifPresent(c -> order.setCustomerName(c.getName()));
        }
        return orderRepository.save(order);
    }

    @PutMapping("/{id}")
    public Order update(@PathVariable Long id, @Valid @RequestBody Order req) {
        Order existing = orderRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "주문을 찾을 수 없습니다."));
        existing.setCustomerId(req.getCustomerId());
        existing.setCustomerName(req.getCustomerName());
        existing.setProductName(req.getProductName());
        existing.setQuantity(req.getQuantity());
        existing.setUnitPrice(req.getUnitPrice());
        existing.setStatus(req.getStatus());
        if (req.getOrderDate() != null) {
            existing.setOrderDate(req.getOrderDate());
        }
        return orderRepository.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!orderRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "주문을 찾을 수 없습니다.");
        }
        orderRepository.deleteById(id);
    }
}
