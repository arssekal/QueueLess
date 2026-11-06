package com.arssekal.QueueLess.exception;

public class QueueNotFoundException extends RuntimeException {
    public QueueNotFoundException(Long queueId) {
        super("The queue with ID " + queueId + " was not found");
    }

    public QueueNotFoundException() {
        super("The queue was not found");
    }

}
