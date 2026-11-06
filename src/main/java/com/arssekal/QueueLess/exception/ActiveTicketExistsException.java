package com.arssekal.QueueLess.exception;

public class ActiveTicketExistsException extends RuntimeException {
    public ActiveTicketExistsException(String message) {
        super(message);
    }

    public ActiveTicketExistsException() {
        super("The visitor already has a WAITING or CALLED ticket in that queue");
    }

}
