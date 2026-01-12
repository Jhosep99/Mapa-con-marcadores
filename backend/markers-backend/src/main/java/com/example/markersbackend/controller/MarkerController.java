package com.example.markersbackend.controller;

import com.example.markersbackend.model.Marker;
import com.example.markersbackend.repository.MarkerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/markers")
@CrossOrigin(origins = "http://localhost:4200")
public class MarkerController {

    private final MarkerRepository repository;

    public MarkerController(MarkerRepository repository) {
        this.repository = repository;
    }

    // LISTAR TODOS
    @GetMapping
    public List<Marker> getAllMarkers() {
        return repository.findAll();
    }

    // CREAR
    @PostMapping
    public Marker createMarker(@RequestBody Marker marker) {
        return repository.save(marker);
    }

    // EDITAR
    @PutMapping("/{id}")
    public Marker updateMarker(
            @PathVariable Long id,
            @RequestBody Marker marker
    ) {
        marker.setId(id);
        return repository.save(marker);
    }

    // ELIMINAR
    @DeleteMapping("/{id}")
    public void deleteMarker(@PathVariable Long id) {
        repository.deleteById(id);
    }
}

