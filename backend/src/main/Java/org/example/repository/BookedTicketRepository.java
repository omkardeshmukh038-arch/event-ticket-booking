
package org.example.repository;

import org.example.entity.BookedTicket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookedTicketRepository extends JpaRepository<BookedTicket, Long> {

    @Query("SELECT b FROM BookedTicket b WHERE b.user_id.id = :userId")
    List<BookedTicket> findBookingsByUserId(@Param("userId") Long userId);

}
