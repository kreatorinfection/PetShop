package com.bryan.br.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.bryan.br.entities.Animal;

public interface AnimalRepository extends JpaRepository<Animal, Long> {

}