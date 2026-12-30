package org.example.repository;

import org.example.entity.CreateEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CreateEventRepository extends JpaRepository<CreateEvent,Long> {

    Optional<CreateEvent> findById(Long Id);

}
