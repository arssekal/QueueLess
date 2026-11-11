package com.arssekal.QueueLess.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.arssekal.QueueLess.dto.WaitingTicketResponse;
import com.arssekal.QueueLess.service.QueueService;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;


@RestController 
@RequestMapping("/api/queues")
public class QueueController {
    private final QueueService queueService;

    public QueueController(QueueService queueService) {
        this.queueService = queueService;
    }

    @GetMapping("/{queueId}/tickets")
    public ResponseEntity<List<WaitingTicketResponse>> getWaitingTickets(@PathVariable Long queueId) {
        return new ResponseEntity<>(queueService.getWaitingTicketsForQueue(queueId), HttpStatus.OK);
    }

    @PostMapping("/{queueId}/call-next")
    public ResponseEntity<WaitingTicketResponse> callNextTicket(@PathVariable Long queueId) {
        return new ResponseEntity<>(queueService.callNextTicket(queueId), HttpStatus.OK);
    }
}
