package com.examly.springapp.service;

import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Customer;
import com.examly.springapp.repository.CustomerRepository;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public Customer addCustomer(Customer customerData) {
        if (customerRepository.findByEmail(customerData.getEmail()).isPresent()) {
            throw new DataIntegrityViolationException("Email already exists");
        }

        if (customerData.getRegistrationDate() == null) {
            customerData.setRegistrationDate(java.time.LocalDate.now());
        }
        return customerRepository.save(customerData);
    }

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id).orElseThrow(
                () -> new IllegalArgumentException("Customer with ID " + id + " not found"));
    }

    public Customer updateCustomer(Long id, Customer customerData) {
        Customer existingCustomer = customerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Customer with ID " + id + " not found"));

        if (!existingCustomer.getEmail().equals(customerData.getEmail())
                && customerRepository.findByEmail(customerData.getEmail()).isPresent()) {
            throw new DataIntegrityViolationException("Email already exists");
        }

        existingCustomer.setFirstName(customerData.getFirstName());
        existingCustomer.setLastName(customerData.getLastName());
        existingCustomer.setEmail(customerData.getEmail());
        existingCustomer.setPhoneNumber(customerData.getPhoneNumber());
        existingCustomer.setCustomerType(customerData.getCustomerType());

        return customerRepository.save(existingCustomer);
    }

}