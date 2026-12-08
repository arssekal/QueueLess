
package com.arssekal.QueueLess.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import com.arssekal.QueueLess.dto.EmployeeQueueSnapshotResponse;
import com.arssekal.QueueLess.dto.EmployeeQueueTicketResponse;
import com.arssekal.QueueLess.entity.Employee;
import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.entity.Ticket;
import com.arssekal.QueueLess.enums.TicketStatus;
import com.arssekal.QueueLess.exception.QueueNotFoundException;
import com.arssekal.QueueLess.repository.EmployeeRepository;
import com.arssekal.QueueLess.repository.QueueRepository;
import com.arssekal.QueueLess.repository.TicketRepository;

@Service
public class EmployeeQueueSnapshotService {

    private final EmployeeRepository employeeRepository;
    private final QueueRepository queueRepository;
    private final TicketRepository ticketRepository;

    public EmployeeQueueSnapshotService(
            EmployeeRepository employeeRepository,
            QueueRepository queueRepository,
            TicketRepository ticketRepository) {

        this.employeeRepository = employeeRepository;
        this.queueRepository = queueRepository;
        this.ticketRepository = ticketRepository;
    }

    @Transactional(readOnly = true)
    public EmployeeQueueSnapshotResponse getSnapshot(String employeeEmail, Long queueId) {

        Employee employee = employeeRepository
            .findByEmail(employeeEmail)
            .orElseThrow(() ->
                new UsernameNotFoundException("Employee not found")
            );

        Long institutionId = employee.getInstitution().getId();

        Queue queue = queueRepository
            .findByIdAndService_Institution_Id(
                queueId, institutionId
            )
            .orElseThrow(() -> new QueueNotFoundException(queueId));

        List<EmployeeQueueTicketResponse> waiting =
            ticketRepository
                .findByQueueAndStatusOrderByTicketNumberAsc(
                    queue, TicketStatus.WAITING
                )
                .stream()
                .map(this::toResponse)
                .toList();

        EmployeeQueueTicketResponse called =
            ticketRepository
                .findFirstByQueueAndStatusOrderByTicketNumberAsc(
                    queue, TicketStatus.CALLED
                )
                .map(this::toResponse)
                .orElse(null);

        long completed = ticketRepository.countByQueueAndStatus(
            queue, TicketStatus.COMPLETED
        );

        long skipped = ticketRepository.countByQueueAndStatus(
            queue, TicketStatus.SKIPPED
        );

        return new EmployeeQueueSnapshotResponse(
            queue.getId(),
            queue.getStatus(),
            waiting.size(),
            completed,
            skipped,
            called,
            waiting
        );
    }

    private EmployeeQueueTicketResponse toResponse(Ticket ticket) {
        return new EmployeeQueueTicketResponse(
            ticket.getId(),
            ticket.getTicketNumber(),
            ticket.getStatus(),
            ticket.getCreatedAt()
        );
    }
}
