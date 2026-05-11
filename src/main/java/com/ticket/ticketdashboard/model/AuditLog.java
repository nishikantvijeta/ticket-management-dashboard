package com.ticket.ticketdashboard.model;

import java.time.LocalDateTime;

public class AuditLog {

    private long id;
    private String actionType;
    private LocalDateTime timestamp;
    private String details;

    public AuditLog(long id, String actionType, LocalDateTime timestamp, String details) {
        this.id = id;
        this.actionType = actionType;
        this.timestamp = timestamp;
        this.details = details;
    }

    public long getId() {
        return id;
    }

    public String getActionType() {
        return actionType;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public String getDetails() {
        return details;
    }
}
