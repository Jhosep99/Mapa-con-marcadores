package com.example.markersbackend.repository;

import com.example.markersbackend.model.Marker;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MarkerRepository extends JpaRepository<Marker, Long> {
}

