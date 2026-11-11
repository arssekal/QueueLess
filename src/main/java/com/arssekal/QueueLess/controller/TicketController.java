package com.arssekal.QueueLess.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.arssekal.QueueLess.dto.CreateTicketRequest;
import com.arssekal.QueueLess.dto.TicketResponse;
import com.arssekal.QueueLess.dto.TicketTrackingResponse;
import com.arssekal.QueueLess.service.TicketService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController 
@RequestMapping ("/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    @PostMapping
    public ResponseEntity<TicketResponse> createTicket(@Valid  @RequestBody CreateTicketRequest request) {        
        return new ResponseEntity<>(ticketService.createTicket(request), HttpStatus.CREATED);
    }

    @GetMapping("/{trackingToken}")
    public ResponseEntity<TicketTrackingResponse> trackTicket(@PathVariable String trackingToken) {
        return new ResponseEntity<>(ticketService.trackTicket(trackingToken), HttpStatus.OK);
    }
    @PatchMapping("/{ticketId}/skip")
    public ResponseEntity<Void> skipTicket(@PathVariable Long ticketId) {
        ticketService.skipTicket(ticketId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PatchMapping("/{ticketId}/complete")
    public ResponseEntity<Void> markTicketAsCompleted(@PathVariable Long ticketId) {
        ticketService.markTicketAsCompleted(ticketId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
