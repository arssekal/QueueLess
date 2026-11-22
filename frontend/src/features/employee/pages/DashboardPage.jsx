import { useState } from "react";
import { Box, Paper, Stack, Typography, Grid } from "@mui/material";

import QueueSelector from "../components/QueueSelector";
import InstitutionInfo from "../components/InstitutionInfo";
import QueueStatusControl from "../components/QueueStatusControl";

// Mock data for UI development
const initialQueues = [
  {
    id: 1,
    name: "Registrar — Document Request",
    status: "OPEN",
  },
  {
    id: 2,
    name: "Student Certificates",
    status: "CLOSED",
  },
  {
    id: 3,
    name: "Payment Services",
    status: "OPEN",
  },
];

function DashboardPage() {
  const [queues, setQueues] = useState(initialQueues);
  const [selectedQueueId, setSelectedQueueId] = useState(1);

  const selectedQueue = queues.find((queue) => queue.id === selectedQueueId);

  function handleStatusChange(nextStatus) {
    setQueues((previous) =>
      previous.map((queue) =>
        queue.id === selectedQueueId ? { ...queue, status: nextStatus } : queue,
      ),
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
          <InstitutionInfo institutionName="State University" />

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

      <Typography color="text.secondary">
        Managing: {selectedQueue?.name ?? "No queue selected"}
      </Typography>
    </Stack>
  );
}

export default DashboardPage;
