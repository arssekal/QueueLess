package com.arssekal.QueueLess.exception;

public class CalledTicketAlreadyExistsException extends RuntimeException {
    public CalledTicketAlreadyExistsException() {
        super("A ticket has already been called for this queue");
    }
}
