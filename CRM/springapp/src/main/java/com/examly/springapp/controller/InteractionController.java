package com.examly.springapp.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Interaction;
import com.examly.springapp.service.InteractionService;
import com.fasterxml.jackson.databind.exc.InvalidFormatException;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class InteractionController {

    @Autowired
    private InteractionService interactionService;

    @PostMapping("/interactions")
    public ResponseEntity<?>addInteraction(@Valid @RequestBody Interaction interactionData)
    {
        try{
            Interaction saved=interactionService.addInteraction(interactionData);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        }
        catch(IllegalArgumentException ex)
        {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message",ex.getMessage()));
        }
    }

    @GetMapping("/customers/{customerId}/interactions")
    public ResponseEntity<List<Interaction>>getByCustomerId(@PathVariable Long customerId){

        return ResponseEntity.ok(interactionService.getInteractionsByCustomerId(customerId));
    }

    @ExceptionHandler(InvalidFormatException.class)
    public ResponseEntity<?>handleInvalidEnum(InvalidFormatException ex)
    {
        String path=ex.getPathReference();
        if(path.contains("interactionType"))
        {
            return ResponseEntity.badRequest().body(Map.of("message","Invalid interactionType"));
        }
        else if(path.contains("status"))
        {
            return ResponseEntity.badRequest().body(Map.of("message","Invalid status"));
        }
        return ResponseEntity.badRequest().body(Map.of("message","Invalid value"));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidationErrors(MethodArgumentNotValidException ex)
    {
        String msg=ex.getBindingResult().getFieldError().getDefaultMessage();
        return ResponseEntity.badRequest().body(Map.of("message",msg));
    }


}
