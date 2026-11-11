package com.arssekal.QueueLess.exception;

public class TicketNotFoundException extends RuntimeException {
    public TicketNotFoundException() {
        super("Ticket not found");
    }
    public TicketNotFoundException(String message) {
        super(message);
    }
}
