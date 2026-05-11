package com.ticket.ticketdashboard.service;

import com.ticket.ticketdashboard.model.Ticket;
import com.ticket.ticketdashboard.repository.TicketRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TicketService {

    private final TicketRepository ticketRepository;

    public TicketService(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    public List<Ticket> getAllTickets() {
        return ticketRepository.findByIsDeletedFalse();
    }

    public Ticket getTicketById(int id) {
        return ticketRepository.findById(id).orElse(null);
    }

    public Ticket addTicket(Ticket ticket) {
        ticket.setDeleted(false);
        return ticketRepository.save(ticket);
    }

    public Ticket updateTicket(int id, Ticket updated) {
        Ticket existing = ticketRepository.findById(id).orElse(null);
        if (existing == null) return null;

        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setStatus(updated.getStatus());
        existing.setPriority(updated.getPriority());
        existing.setCategory(updated.getCategory());
        existing.setAssignedTo(updated.getAssignedTo());

        return ticketRepository.save(existing);
    }

    public void deleteTicket(int id) {
        Ticket ticket = ticketRepository.findById(id).orElse(null);
        if (ticket != null) {
            ticket.setDeleted(true); // Soft delete
            ticketRepository.save(ticket);
        }
    }
}