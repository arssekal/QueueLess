package com.arssekal.QueueLess.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;

import com.arssekal.QueueLess.dto.CreateTicketRequest;
import com.arssekal.QueueLess.dto.TicketResponse;
import com.arssekal.QueueLess.dto.TicketTrackingResponse;
import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.entity.Ticket;
import com.arssekal.QueueLess.enums.QueueStatus;
import com.arssekal.QueueLess.enums.TicketStatus;
import com.arssekal.QueueLess.exception.ActiveTicketExistsException;
import com.arssekal.QueueLess.exception.QueueClosedException;
import com.arssekal.QueueLess.exception.QueueNotFoundException;
import com.arssekal.QueueLess.exception.TicketNotFoundException;
import com.arssekal.QueueLess.repository.QueueRepository;
import com.arssekal.QueueLess.repository.TicketRepository;

class TicketServiceImplTest {
    private static final Long QUEUE_ID = 10L;
    private static final Long TICKET_NUMBER = 3L;
    private static final String VISITOR = "visitor-123";
    private static final String TOKEN = "tracking-token";
    private static final LocalDateTime CREATED_AT = LocalDateTime.of(2026, 1, 1, 10, 0);

    private final QueueRepository queueRepository = mock(QueueRepository.class);
    private final TicketRepository ticketRepository = mock(TicketRepository.class);
    private final TicketServiceImpl service = new TicketServiceImpl(ticketRepository, queueRepository);
    private final CreateTicketRequest request = new CreateTicketRequest(QUEUE_ID, VISITOR);

    @Test
    void createsWaitingTicketInOpenQueue() {
        Queue queue = Queue.builder().id(QUEUE_ID).status(QueueStatus.OPEN).lastIssuedNumber(2L).build();
        when(queueRepository.findById(QUEUE_ID)).thenReturn(Optional.of(queue));
        when(ticketRepository.save(any(Ticket.class))).thenAnswer(invocation -> {
            Ticket ticket = invocation.getArgument(0);
            ticket.setId(42L);
            ticket.setCreatedAt(CREATED_AT);
            return ticket;
        });

        TicketResponse response = service.createTicket(request);

        assertEquals(42L, response.id());
        assertEquals(QUEUE_ID, response.queueId());
        assertEquals(TICKET_NUMBER, response.ticketNumber());
        assertEquals(TicketStatus.WAITING, response.status());
        assertNotNull(response.trackingToken());
        assertFalse(response.trackingToken().isBlank());
        assertEquals(CREATED_AT, response.createdAt());
        assertEquals(TICKET_NUMBER, queue.getLastIssuedNumber());
    }

    @Test
    void rejectsCreationWhenQueueDoesNotExist() {
        when(queueRepository.findById(QUEUE_ID)).thenReturn(Optional.empty());

        assertThrows(QueueNotFoundException.class, () -> service.createTicket(request));
        verifyNoInteractions(ticketRepository);
    }

    @Test
    void rejectsCreationWhenQueueIsClosed() {
        Queue queue = Queue.builder().id(QUEUE_ID).status(QueueStatus.CLOSED).build();
        when(queueRepository.findById(QUEUE_ID)).thenReturn(Optional.of(queue));

        assertThrows(QueueClosedException.class, () -> service.createTicket(request));
        verifyNoInteractions(ticketRepository);
    }

    @Test
    void rejectsCreationWhenVisitorHasActiveTicket() {
        Queue queue = Queue.builder().id(QUEUE_ID).status(QueueStatus.OPEN).build();
        when(queueRepository.findById(QUEUE_ID)).thenReturn(Optional.of(queue));
        when(ticketRepository.existsByQueue_IdAndVisitorIdentifierAndStatusIn(
                QUEUE_ID, VISITOR, List.of(TicketStatus.WAITING, TicketStatus.CALLED)))
                .thenReturn(true);

        assertThrows(ActiveTicketExistsException.class, () -> service.createTicket(request));
        verify(ticketRepository, never()).save(any(Ticket.class));
    }

    @Test
    void returnsTicketInformationForValidToken() {
        Queue queue = Queue.builder().id(QUEUE_ID).build();
        Ticket ticket = trackingTicket(queue, TicketStatus.CALLED);
        when(ticketRepository.findByTrackingToken(TOKEN)).thenReturn(Optional.of(ticket));

        TicketTrackingResponse response = service.trackTicket(TOKEN);

        assertEquals(new TicketTrackingResponse(QUEUE_ID, TICKET_NUMBER, TicketStatus.CALLED, CREATED_AT, 0L),
                response);
    }

    @Test
    void rejectsTrackingWhenTokenDoesNotExist() {
        String invalidToken = "unknown-token";
        when(ticketRepository.findByTrackingToken(invalidToken)).thenReturn(Optional.empty());

        assertThrows(TicketNotFoundException.class, () -> service.trackTicket(invalidToken));
    }

    @Test
    void returnsTwoPeopleAheadForWaitingTicket() {
        Queue queue = Queue.builder().id(QUEUE_ID).build();
        Ticket ticket = trackingTicket(queue, TicketStatus.WAITING);
        when(ticketRepository.findByTrackingToken(TOKEN)).thenReturn(Optional.of(ticket));
        when(ticketRepository.countByStatusAndQueueAndTicketNumberLessThan(
                TicketStatus.WAITING, queue, TICKET_NUMBER)).thenReturn(2L);

        TicketTrackingResponse response = service.trackTicket(TOKEN);

        assertEquals(2L, response.peopleAhead());
    }

    private Ticket trackingTicket(Queue queue, TicketStatus status) {
        return Ticket.builder()
                .queue(queue)
                .ticketNumber(TICKET_NUMBER)
                .status(status)
                .trackingToken(TOKEN)
                .createdAt(CREATED_AT)
                .build();
    }
}
