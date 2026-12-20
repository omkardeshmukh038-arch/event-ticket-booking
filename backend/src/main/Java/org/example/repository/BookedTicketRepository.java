package org.example.repository;

import org.example.entity.BookedTicket;
import org.example.entity.CreateEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookedTicketRepository extends JpaRepository<BookedTicket,Long> {
}
