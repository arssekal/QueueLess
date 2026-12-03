import { useState } from "react";
import { Box, Paper, Stack, Typography, Grid } from "@mui/material";

import QueueSelector from "../components/QueueSelector";
import InstitutionInfo from "../components/InstitutionInfo";
import QueueStatusControl from "../components/QueueStatusControl";
import StatsCard from "../components/StatsCard";
import CurrentlyCalled from "../components/CurrentlyCalled";
import TicketActions from "../components/TicketActions";
import WaitingQueueTable from "../components/WaitingQueueTable";

import { useOutletContext } from "react-router-dom";

// Mock data for UI development

const initialQueues = [
  {
    id: 1,
    name: "Registrar — Document Request",
    status: "OPEN",
    stats: {
      waiting: 12,
      completed: 28,
      skipped: 3,
    },
    currentlyCalled: {
      id: "A-6",
      ticketNumber: 6,
      displayNumber: "A-006",
      status: "CALLED",
    },
    waitingTickets: createMockWaitingTickets("A", 7, 12),
  },
  {
    id: 2,
    name: "Student Certificates",
    status: "CLOSED",
    stats: {
      waiting: 4,
      completed: 15,
      skipped: 2,
    },
    currentlyCalled: null,
    waitingTickets: createMockWaitingTickets("B", 1, 4),
  },
  {
    id: 3,
    name: "Payment Services",
    status: "OPEN",
    stats: {
      waiting: 7,
      completed: 21,
      skipped: 1,
    },
    currentlyCalled: null,
    waitingTickets: createMockWaitingTickets("C", 1, 7),
  },
];

function createMockWaitingTickets(prefix, firstNumber, count) {
  return Array.from({ length: count }, (_, index) => {
    const number = firstNumber + index;

    return {
      id: `${prefix}-${number}`,
      ticketNumber: number,
      displayNumber: `${prefix}-${String(number).padStart(3, "0")}`,
      status: "WAITING",
      createdAt: new Date(2026, 10, 22, 10, 24 + index * 2).toISOString(),
    };
  });
}

function DashboardPage() {
  const [queues, setQueues] = useState(initialQueues);
  const [selectedQueueId, setSelectedQueueId] = useState(1);
  const employee = useOutletContext();

  const selectedQueue = queues.find((queue) => queue.id === selectedQueueId);

  function handleStatusChange(nextStatus) {
    setQueues((previous) =>
      previous.map((queue) =>
        queue.id === selectedQueueId ? { ...queue, status: nextStatus } : queue,
      ),
    );
  }

  function handleCallNext() {
    setQueues((previous) =>
      previous.map((queue) => {
        if (queue.id !== selectedQueueId) return queue;

        // Only one ticket can be CALLED at a time.
        if (queue.currentlyCalled?.status === "CALLED") {
          return queue;
        }

        const waiting = queue.waitingTickets
          .filter((ticket) => ticket.status === "WAITING")
          .sort((a, b) => a.ticketNumber - b.ticketNumber);

        if (waiting.length === 0) return queue;

        const nextTicket = waiting[0];

        return {
          ...queue,
          currentlyCalled: {
            ...nextTicket,
            status: "CALLED",
          },
          waitingTickets: queue.waitingTickets.filter(
            (ticket) => ticket.id !== nextTicket.id,
          ),
          stats: {
            ...queue.stats,
            waiting: waiting.length - 1,
          },
        };
      }),
    );
  }

  function handleComplete() {
    setQueues((previous) =>
      previous.map((queue) => {
        if (queue.id !== selectedQueueId) return queue;

        if (queue.currentlyCalled?.status !== "CALLED") {
          return queue;
        }

        return {
          ...queue,
          currentlyCalled: null,
          stats: {
            ...queue.stats,
            completed: queue.stats.completed + 1,
          },
        };
      }),
    );
  }

  function handleSkip() {
    setQueues((previous) =>
      previous.map((queue) => {
        if (queue.id !== selectedQueueId) return queue;

        if (queue.currentlyCalled?.status !== "CALLED") {
          return queue;
        }

        return {
          ...queue,
          currentlyCalled: null,
          stats: {
            ...queue.stats,
            skipped: queue.stats.skipped + 1,
          },
        };
      }),
    );
  }

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={800}>
          Queue Dashboard
        </Typography>

        <Typography color="text.secondary">
          Manage queues, serve visitors, and track service activity.
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
      >
        <Box
          sx={{
            display: "grid",
            width: "100%",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              lg: "minmax(0, 1fr) minmax(0, 1.4fr) minmax(275px, 1fr)",
            },
            gap: 3,
            alignItems: "end",
          }}
        >
          <InstitutionInfo institutionName={employee.institutionName} />
          <QueueSelector
            queues={queues}
            value={selectedQueueId}
            onChange={setSelectedQueueId}
          />

          {selectedQueue && (
            <QueueStatusControl
              key={selectedQueue.id}
              status={selectedQueue.status}
              onStatusChange={handleStatusChange}
            />
          )}
        </Box>
      </Paper>

      {/* Statistics for the selected queue */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(3, minmax(0, 1fr))",
          },
          gap: 3,
        }}
      >
        <StatsCard type="waiting" value={selectedQueue?.stats.waiting ?? 0} />

        <StatsCard
          type="completed"
          value={selectedQueue?.stats.completed ?? 0}
        />

        <StatsCard type="skipped" value={selectedQueue?.stats.skipped ?? 0} />
      </Box>

      {/* Queue management area */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            lg: "repeat(2, minmax(0, 1fr))",
          },
          gap: 3,
          alignItems: "stretch",
        }}
      >
        {/* Left: Currently Called + Actions */}
        <CurrentlyCalled
          ticket={selectedQueue?.currentlyCalled ?? null}
          actions={
            <TicketActions
              currentlyCalled={selectedQueue?.currentlyCalled ?? null}
              hasWaitingTickets={
                (selectedQueue?.waitingTickets?.length ?? 0) > 0
              }
              onCallNext={handleCallNext}
              onComplete={handleComplete}
              onSkip={handleSkip}
            />
          }
        />

        {/* Right: FIFO Waiting Queue */}
        <WaitingQueueTable tickets={selectedQueue?.waitingTickets ?? []} />
      </Box>
    </Stack>
  );
}

export default DashboardPage;
