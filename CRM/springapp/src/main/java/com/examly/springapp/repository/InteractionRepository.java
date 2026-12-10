package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.model.Interaction;


@Repository
public interface InteractionRepository extends JpaRepository <Interaction,Long>{

    List<Interaction>findByCustomerId(Long customerId);
}
