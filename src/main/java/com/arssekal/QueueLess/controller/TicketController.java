package com.arssekal.QueueLess.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.arssekal.QueueLess.dto.CreateTicketRequest;
import com.arssekal.QueueLess.dto.TicketResponse;
import com.arssekal.QueueLess.service.TicketService;

import jakarta.validation.Valid;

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
    
}
