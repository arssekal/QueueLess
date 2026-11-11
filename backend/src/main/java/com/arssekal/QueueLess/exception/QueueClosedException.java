package com.arssekal.QueueLess.exception;

public class QueueClosedException extends RuntimeException {
    public QueueClosedException(String message) {
        super(message);
    }

    public QueueClosedException() {
        super("The queue is closed");
    }
}
