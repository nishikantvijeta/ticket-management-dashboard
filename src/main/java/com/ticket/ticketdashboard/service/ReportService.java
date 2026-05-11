package com.ticket.ticketdashboard.service;




import com.ticket.ticketdashboard.model.Ticket;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReportService {
	private final TicketService ticketService;

    public ReportService(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    public Map<String, Long> summaryBy(String field) {
        List<Ticket> tickets = ticketService.getAllTickets();
        Map<String, Long> result = new HashMap<>();

        for (Ticket t : tickets) {
            String key;
            switch (field) {
                case "status" -> key = t.getStatus();
                case "priority" -> key = t.getPriority();
                default -> key = "Unknown";
            }
            result.put(key, result.getOrDefault(key, 0L) + 1);
        }
        return result;
    }

    public Map<String, Object> utilization() {
        List<Ticket> tickets = ticketService.getAllTickets();
        Map<String, Integer> count = new HashMap<>();

        for (Ticket t : tickets) {
            count.put(t.getAssignedTo(),
                    count.getOrDefault(t.getAssignedTo(), 0) + 1);
        }

        Map<String, Double> utilization = new HashMap<>();
        int total = tickets.size();

        for (String assignee : count.keySet()) {
            utilization.put(assignee,
                    (count.get(assignee) * 100.0) / total);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("totalTickets", total);
        response.put("utilizationByAssignee", utilization);
        response.put("overallUtilizationPercentage", 100.0);

        return response;
    }
//	public Map<String, Object> utilization() {
//		// TODO Auto-generated method stub
//		return null;
//	}
//
//	public Map<String, Long> summaryBy() {
//		// TODO Auto-generated method stub
//		return null;
//	}

}
