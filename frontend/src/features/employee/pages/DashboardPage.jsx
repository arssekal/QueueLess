import { useState } from "react";
import { Box, Paper, Stack, Typography, Grid } from "@mui/material";

import QueueSelector from "../components/QueueSelector";
import InstitutionInfo from "../components/InstitutionInfo";

// Mock data for UI development
const queues = [
  { id: 1, name: "Registrar — Document Request" },
  { id: 2, name: "Student Certificates" },
  { id: 3, name: "Payment Services" },
];

function DashboardPage() {
  const [selectedQueueId, setSelectedQueueId] = useState(1);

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

      <Paper
        elevation={0}
        sx={{
          p: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 5 }}>
            <InstitutionInfo institutionName="State University" />
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <QueueSelector
              queues={queues}
              value={selectedQueueId}
              onChange={setSelectedQueueId}
            />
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
