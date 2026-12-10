package com.examly.springapp.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Customer;
import com.examly.springapp.model.Interaction;
import com.examly.springapp.repository.CustomerRepository;
import com.examly.springapp.repository.InteractionRepository;

@Service
public class InteractionService {

    @Autowired
    private InteractionRepository interactionRepository;

    @Autowired
    private CustomerRepository customerRepository;
    
    public Interaction addInteraction(Interaction interactionData)
    {
        Customer customer=customerRepository.findById(interactionData.getCustomerId())
                .orElseThrow(()->new IllegalArgumentException("Customer not found"));

        if(interactionData.getInteractionDate()==null)
        {
            interactionData.setInteractionDate(LocalDateTime.now());
        }

        return interactionRepository.save(interactionData);
    }

    public List<Interaction>getInteractionsByCustomerId(Long customerId)
    {
        return interactionRepository.findByCustomerId(customerId);
    }
}
