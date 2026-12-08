import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate, useOutletContext } from "react-router-dom";

import InstitutionInfo from "../components/InstitutionInfo";
import QueueSelector from "../components/QueueSelector";
import QueueStatusControl from "../components/QueueStatusControl";
import StatsCard from "../components/StatsCard";
import CurrentlyCalled from "../components/CurrentlyCalled";
import WaitingQueueTable from "../components/WaitingQueueTable";
import TicketActions from "../components/TicketActions";

function DashboardPage() {
  const employee = useOutletContext();
  const navigate = useNavigate();

  const [queues, setQueues] = useState([]);
  const [selectedQueueId, setSelectedQueueId] = useState("");

  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");

  const [snapshot, setSnapshot] = useState(null);
  const [snapshotLoading, setSnapshotLoading] = useState(false);
  const [snapshotError, setSnapshotError] = useState("");


  function handleQueueChange(queueId) {
    setSelectedQueueId(Number(queueId));
    setSnapshot(null);
    setSnapshotError("");
    setSnapshotLoading(true);
  }


  // Load queues belonging to the employee's institution.
  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      try {
        const response = await fetch("/api/employees/me/services", {
          credentials: "include",
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error("Unable to load services.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid services response.");
        }

        const mappedQueues = data
          .filter((service) => service.queueId != null)
          .map((service) => ({
            id: service.queueId,
            serviceId: service.serviceId,
            name: service.serviceName,
            status: service.queueStatus,
          }));

        if (!controller.signal.aborted) {
          setQueues(mappedQueues);
          const firstQueueId = mappedQueues[0]?.id ?? "";

          setSelectedQueueId(firstQueueId);
          setSnapshot(null);
          setSnapshotError("");
          setSnapshotLoading(firstQueueId !== "");
        }
      } catch {
        if (!controller.signal.aborted) {
          setServicesError("Unable to load institution services.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setServicesLoading(false);
        }
      }
    }

    loadServices();

    return () => controller.abort();
  }, []);

  // Load the selected queue's real database state.
  useEffect(() => {
    if (selectedQueueId === "") return;

    const controller = new AbortController();

    async function loadSnapshot() {
      try {
        const response = await fetch(
          `/api/employees/me/queues/${selectedQueueId}/snapshot`,
          {
            credentials: "include",
            signal: controller.signal,
            headers: { Accept: "application/json" },
          },
        );

        if (!response.ok) {
          throw new Error("Unable to load queue data.");
        }

        const data = await response.json();

        if (data.queueId !== selectedQueueId) {
          throw new Error("Unexpected queue response.");
        }

        if (!controller.signal.aborted) {
          setSnapshot(data);
          setSnapshotError("");
        }
      } catch {
        if (!controller.signal.aborted) {
          setSnapshotError("Unable to load queue data.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setSnapshotLoading(false);
        }
      }
    }

    loadSnapshot();

    return () => controller.abort();
  }, [selectedQueueId]);

  const selectedQueue = queues.find((queue) => queue.id === selectedQueueId);

  // Current backend numbers are numeric, without a letter prefix.
  const formatTicket = (ticket) =>
    ticket
      ? {
          ...ticket,
          displayNumber: String(ticket.ticketNumber),
        }
      : null;

  const calledTicket = formatTicket(snapshot?.currentlyCalled);

  const waitingTickets = snapshot?.waitingTickets.map(formatTicket) ?? [];

  const showSnapshot =
    !servicesLoading &&
    !servicesError &&
    !snapshotLoading &&
    !snapshotError &&
    snapshot !== null;

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={800}>
          Queue Dashboard
        </Typography>
        <Typography color="text.secondary">
          Manage queues and monitor service activity.
        </Typography>
      </Box>

      {servicesError && <Alert severity="error">{servicesError}</Alert>}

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
            onChange={handleQueueChange}
            disabled={servicesLoading || Boolean(servicesError)}
          />

          {showSnapshot && (
            <QueueStatusControl
              key={selectedQueueId}
              status={snapshot.queueStatus}
              onStatusChange={() => {}}
              disabled
            />
          )}
        </Box>
      </Paper>

      {(servicesLoading || snapshotLoading) && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress aria-label="Loading queue" />
        </Box>
      )}

      {!servicesLoading && !servicesError && queues.length === 0 && (
        <Alert severity="info">
          No queues are configured for your institution.
        </Alert>
      )}

      {snapshotError && <Alert severity="error">{snapshotError}</Alert>}

      {showSnapshot && (
        <>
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
            <StatsCard type="waiting" value={snapshot.waitingCount} />
            <StatsCard type="completed" value={snapshot.completedCount} />
            <StatsCard type="skipped" value={snapshot.skippedCount} />
          </Box>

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
            <CurrentlyCalled
              ticket={calledTicket}
              actions={
                <TicketActions
                  currentlyCalled={calledTicket}
                  hasWaitingTickets={waitingTickets.length > 0}
                  loading
                />
              }
            />

            <WaitingQueueTable tickets={waitingTickets} />
          </Box>

          <Typography variant="caption" color="text.secondary">
            Showing database data for {selectedQueue?.name}. Updates are loaded
            when a queue is selected or the page is refreshed.
          </Typography>
        </>
      )}
    </Stack>
  );
}

export default DashboardPage;
