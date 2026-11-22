import { useMemo } from "react";
import {
  Box,
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";

function WaitingQueueTable({ tickets = [] }) {
  // Only WAITING tickets, oldest ticket number first.
  const waitingTickets = useMemo(
    () =>
      tickets
        .filter((ticket) => ticket.status === "WAITING")
        .sort((a, b) => a.ticketNumber - b.ticketNumber),
    [tickets],
  );

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        minWidth: 0,
      }}
    >
      <Stack spacing={3}>
        {/* Header */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          gap={2}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 44,
                height: 44,
                bgcolor: "#EFF6FF",
                color: "primary.main",
                borderRadius: 2.5,
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}
            >
              <LayersOutlinedIcon />
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={800}>
                Waiting Queue (FIFO)
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Next visitors to be called in order.
              </Typography>
            </Box>
          </Stack>

          <Chip
            label={`${waitingTickets.length} waiting`}
            sx={{
              bgcolor: "#DBEAFE",
              color: "#1D4ED8",
              fontWeight: 700,
              flexShrink: 0,
            }}
          />
        </Stack>

        {/* Waiting tickets */}
        {waitingTickets.length === 0 ? (
          <Box sx={{ py: 6, textAlign: "center" }}>
            <Typography fontWeight={700}>No waiting tickets</Typography>

            <Typography variant="body2" color="text.secondary">
              The queue is currently empty.
            </Typography>
          </Box>
        ) : (
          <TableContainer sx={{ maxHeight: 380 }}>
            <Table stickyHeader size="small" aria-label="Waiting tickets">
              <TableHead>
                <TableRow>
                  <TableCell>#</TableCell>
                  <TableCell>Ticket No.</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Waiting Since</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {waitingTickets.map((ticket, index) => (
                  <TableRow
                    key={ticket.id}
                    sx={{
                      "&:hover": { bgcolor: "#F8FAFF" },
                    }}
                  >
                    <TableCell>{index + 1}</TableCell>

                    <TableCell>
                      <Typography fontWeight={700}>
                        {ticket.displayNumber}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label="WAITING"
                        size="small"
                        sx={{
                          bgcolor: "#DBEAFE",
                          color: "#1D4ED8",
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>

                    <TableCell sx={{ whiteSpace: "nowrap" }}>
                      {new Date(ticket.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Stack>
    </Paper>
  );
}

export default WaitingQueueTable;