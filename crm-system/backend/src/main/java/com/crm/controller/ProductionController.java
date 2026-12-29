package com.crm.controller;

import com.crm.entity.Production;
import com.crm.repository.ProductionRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/productions")
@RequiredArgsConstructor
public class ProductionController {

    private final ProductionRepository productionRepository;

    @GetMapping
    public List<Production> list() {
        return productionRepository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Production create(@Valid @RequestBody Production production) {
        production.setId(null);
        return productionRepository.save(production);
    }

    @PutMapping("/{id}")
    public Production update(@PathVariable Long id, @Valid @RequestBody Production req) {
        Production existing = productionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "생산 기록을 찾을 수 없습니다."));
        existing.setProductName(req.getProductName());
        existing.setLineName(req.getLineName());
        existing.setTargetQty(req.getTargetQty());
        existing.setProducedQty(req.getProducedQty());
        existing.setDefectQty(req.getDefectQty());
        existing.setStatus(req.getStatus());
        if (req.getProductionDate() != null) {
            existing.setProductionDate(req.getProductionDate());
        }
        return productionRepository.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!productionRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "생산 기록을 찾을 수 없습니다.");
        }
        productionRepository.deleteById(id);
    }
}
