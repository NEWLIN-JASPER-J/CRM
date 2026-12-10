package com.examly.springapp.controller;

import com.examly.springapp.model.Customer;
import com.examly.springapp.model.Interaction;
import com.examly.springapp.repository.CustomerRepository;
import com.examly.springapp.repository.InteractionRepository;
import org.springframework.web.bind.annotation.*;

import java.time.format.TextStyle;
import java.time.Month;
import java.util.*;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin
public class AnalyticsController {

    private final CustomerRepository customerRepository;
    private final InteractionRepository interactionRepository;

    public AnalyticsController(CustomerRepository customerRepository, InteractionRepository interactionRepository) {
        this.customerRepository = customerRepository;
        this.interactionRepository = interactionRepository;
    }

    @GetMapping("/kpis")
    public Map<String, Object> getKpis() {
        List<Customer> customers = customerRepository.findAll();
        List<Interaction> interactions = interactionRepository.findAll();

        Map<String, Object> result = new HashMap<>();
        result.put("totalCustomers", customers.size());
        result.put("interactionCount", interactions.size());

        Map<String, Long> customersPerMonth = new LinkedHashMap<>();
        customers.stream()
                .filter(c -> c.getRegistrationDate() != null)
                .forEach(c -> {
                    Month month = c.getRegistrationDate().getMonth();
                    String key = month.getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                    customersPerMonth.put(key, customersPerMonth.getOrDefault(key, 0L) + 1);
                });
        result.put("customersPerMonth", customersPerMonth);

        Map<String, Long> interactionsByType = new HashMap<>();
        interactions.forEach(i ->
                interactionsByType.put(i.getInteractionType().toString(),
                        interactionsByType.getOrDefault(i.getInteractionType(), 0L) + 1)
        );
        result.put("interactionsByType", interactionsByType);

        return result;
    }
}
