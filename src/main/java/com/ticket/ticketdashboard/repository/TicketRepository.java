package com.ticket.ticketdashboard.repository;
import com.ticket.ticketdashboard.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Integer> {

    List<Ticket> findByIsDeletedFalse();
}
