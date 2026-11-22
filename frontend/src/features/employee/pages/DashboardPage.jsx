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
        <Grid container spacing={3} alignItems="end">
          <Grid size={{ xs: 12, lg: 3 }}>
            <InstitutionInfo institutionName="State University" />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <QueueSelector
              queues={queues}
              value={selectedQueueId}
              onChange={setSelectedQueueId}
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 5 }}>
            {selectedQueue && (
              <QueueStatusControl
                key={selectedQueue.id}
                status={selectedQueue.status}
                onStatusChange={handleStatusChange}
              />
            )}
          </Grid>
        </Grid>
      </Paper>

      <Typography color="text.secondary">
        Managing: {selectedQueue?.name ?? "No queue selected"}
      </Typography>
    </Stack>
  );
}

export default DashboardPage;
