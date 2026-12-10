package com.examly.springapp.controller;

import com.examly.springapp.model.Customer;
import com.examly.springapp.repository.CustomerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/customers/search")
@CrossOrigin
public class CustomerSearchController {

    private final CustomerRepository customerRepository;

    public CustomerSearchController(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @GetMapping
    public List<Customer> search(@RequestParam(required = false) String q,
                                  @RequestParam(required = false) String type) {
        List<Customer> all = customerRepository.findAll();

        return all.stream()
                .filter(c -> q == null || (c.getFirstName()+" "+c.getLastName()).toLowerCase().contains(q.toLowerCase()))
                .filter(c -> type == null || c.getCustomerType().name().equalsIgnoreCase(type))
                .collect(Collectors.toList());
    }
}
