package com.arssekal.QueueLess.enums;

public enum TicketStatus {
    WAITING("waiting"),
    CALLED("called"),
    COMPLETED("completed"),
    CANCELLED("cancelled"),
    SKIPPED("skipped");

    private String description;

    private TicketStatus(String description) {
        this.description = description;
    }

    public String getDescription() {
        return description;
    }
}
