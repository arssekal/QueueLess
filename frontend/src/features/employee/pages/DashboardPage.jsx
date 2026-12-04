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

function DashboardPage() {
  const employee = useOutletContext();
  const navigate = useNavigate();

  const [queues, setQueues] = useState([]);
  const [selectedQueueId, setSelectedQueueId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      try {
        const response = await fetch("/api/employees/me/services", {
          credentials: "include",
          signal: controller.signal,
          headers: {
            Accept: "application/json",
          },
        });

        if (response.status === 401 || response.status === 403) {
          navigate("/employee/login", { replace: true });
          return;
        }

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
          setSelectedQueueId(
            mappedQueues.find((queue) => queue.id != null)?.id ?? "",
          );
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => controller.abort();
  }, [navigate]);

  const selectedQueue = queues.find((queue) => queue.id === selectedQueueId);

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

      {error && (
        <Alert severity="error" role="alert">
          {error}
        </Alert>
      )}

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
            onChange={setSelectedQueueId}
            disabled={loading || Boolean(error)}
          />

          {selectedQueue?.status && (
            <QueueStatusControl
              key={selectedQueue.id}
              status={selectedQueue.status}
              onStatusChange={() => {}}
              disabled
            />
          )}
        </Box>
      </Paper>

      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 6,
          }}
        >
          <CircularProgress aria-label="Loading services" />
        </Box>
      ) : !error && queues.length === 0 ? (
        <Alert severity="info">
          No services are assigned to your institution.
        </Alert>
      ) : !error && selectedQueueId === "" ? (
        <Alert severity="info">
          No active queue is configured for these services.
        </Alert>
      ) : !error ? (
        <Alert severity="info">
          Managing {selectedQueue.name}. Queue statistics and ticket actions
          will be connected in the next step.
        </Alert>
      ) : null}
    </Stack>
  );
}

export default DashboardPage;
