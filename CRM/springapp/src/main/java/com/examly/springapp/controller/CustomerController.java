package com.examly.springapp.controller;

import java.net.URI;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Customer;
import com.examly.springapp.service.CustomerService;
import com.fasterxml.jackson.databind.exc.InvalidFormatException;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @PostMapping
    public ResponseEntity<?> addCustomer(@Valid @RequestBody Customer customerData)
    {
        try{

        Customer insertedCustomer=customerService.addCustomer(customerData);
        URI location=URI.create("/api/customers"+insertedCustomer.getId());
        return ResponseEntity.created(location).body(insertedCustomer);
        }

        catch(DataIntegrityViolationException ex){
            return ResponseEntity.status(HttpStatus.CONFLICT)
                   .body(Map.of("message","Email already exists"));
        }

        catch(IllegalArgumentException ex)
        {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                   .body(Map.of("message",ex.getMessage()));
        }
    }

    @GetMapping
    public List<Customer>getAllCustomers(){
        return customerService.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCustomerById(@PathVariable Long id)
    {
        try{
            Customer customer=customerService.getCustomerById(id);
            return ResponseEntity.ok(customer);
        }
        catch(IllegalArgumentException ex)
        {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                   .body(Map.of("message",ex.getMessage()));
        }
    }
    
    @PutMapping("/{id}")
public ResponseEntity<?> updateCustomer(@PathVariable Long id, @Valid @RequestBody Customer customerData) {
    try {
        Customer updatedCustomer = customerService.updateCustomer(id, customerData);
        return ResponseEntity.ok(updatedCustomer);
    } 
    catch (IllegalArgumentException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
               .body(Map.of("message", ex.getMessage()));
    }
    catch (DataIntegrityViolationException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
               .body(Map.of("message", "Email already exists"));
    }
}

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?>handleValidation(MethodArgumentNotValidException ex)
    {
        String errorMessage=ex.getBindingResult().getFieldError().getDefaultMessage();
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
              .body(Map.of("message",errorMessage));
    }

    @ExceptionHandler(InvalidFormatException.class)
    public ResponseEntity<?>handleEnumFormat(InvalidFormatException ex)
    {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
              .body(Map.of("message","Invalid customerType"));
    }

}
