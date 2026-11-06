package com.arssekal.QueueLess.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.arssekal.QueueLess.dto.CreateTicketRequest;
import com.arssekal.QueueLess.dto.TicketResponse;
import com.arssekal.QueueLess.service.TicketService;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@Controller
@RequestMapping ("/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    @PostMapping
    public ResponseEntity<TicketResponse> createTicket(@RequestBody CreateTicketRequest request) {        
        return ResponseEntity.ok(ticketService.createTicket(request))   ;
    }
    
}
