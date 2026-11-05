package com.arssekal.QueueLess.enums;

public enum QueueStatus {
    OPEN("open"),
    CLOSED("closed");
    
    private String description;

    private QueueStatus(String description) {
        this.description = description;
    }

    public String getDescription() {
        return description;
    }
}
