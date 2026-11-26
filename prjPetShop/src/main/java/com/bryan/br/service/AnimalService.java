
package com.bryan.br.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.bryan.br.entities.Animal;
import com.bryan.br.repositories.AnimalRepository;

@Service
public class AnimalService {

    private final AnimalRepository animalRepository;

    public AnimalService(AnimalRepository animalRepository) {
        this.animalRepository = animalRepository;
    }

    public List<Animal> listarTodos() {
        return animalRepository.findAll();
    }

    public Optional<Animal> buscarPorId(Long id) {
        return animalRepository.findById(id);
    }

    public Animal salvar(Animal animal) {
        return animalRepository.save(animal);
    }

    public void excluir(Long id) {
        animalRepository.deleteById(id);
    }
}
