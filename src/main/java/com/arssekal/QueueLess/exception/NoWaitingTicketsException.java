package com.arssekal.QueueLess.exception;

public class NoWaitingTicketsException extends RuntimeException {
    public NoWaitingTicketsException() {
        super("No waiting tickets available in this queue");
    }
}