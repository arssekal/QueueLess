import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
  Stack,
  Switch,
  FormControlLabel,
  Typography,
} from "@mui/material";

import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import { useParams } from "react-router-dom";

import TicketCard from "../components/TicketCard";
import ConnectionStatus from "../components/ConnectionStatus";
import QueuePosition from "../components/QueuePosition";

function TicketTrackingPage() {
  const { trackingToken } = useParams();

  // Mock state for UI testing.
  const [ticket, setTicket] = useState({
    ticketNumber: "A-006",
    status: "WAITING",
    peopleAhead: 3,
    nowServing: "A-002",
  });

  const [connected, setConnected] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [message, setMessage] = useState("");

  const canCancel = ticket.status === "WAITING";

  function handleCancel() {
    // UI simulation only. No backend request.
    setTicket((prev) => ({
      ...prev,
      status: "CANCELLED",
    }));

    setConfirmOpen(false);
    setMessage("Demo: ticket marked as cancelled.");
  }

  return (
    <Stack spacing={3}>
      {/* Page heading */}

      {/* Page heading */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={3}
        sx={{
          width: "100%",
          minWidth: 0,
          mb: 1,
        }}
      >
        <Stack
          direction="row"
          spacing={1.2}
          alignItems="center"
          sx={{ minWidth: 0 }}
        >
          <ConfirmationNumberOutlinedIcon
            sx={{
              color: "primary.main",
              fontSize: 30,
              flexShrink: 0,
            }}
          />

          <Typography
            variant="h5"
            fontWeight={800}
            sx={{
              fontSize: { xs: "1.35rem", sm: "1.5rem" },
              whiteSpace: "nowrap",
            }}
          >
            My Ticket
          </Typography>
        </Stack>

        <ConnectionStatus connected={connected} />
      </Stack>

      {/* Shared ticket display */}
      <TicketCard ticketNumber={ticket.ticketNumber} status={ticket.status} />

      {/* Queue information */}
      <QueuePosition
        peopleAhead={ticket.peopleAhead}
        nowServing={ticket.nowServing}
      />

      {/* Automatic updates helper text */}
      <Stack direction="row" spacing={1.5} alignItems="center">
        <InfoOutlinedIcon sx={{ color: "primary.main" }} />

        <Typography color="text.secondary" variant="body2">
          Your position updates automatically.
        </Typography>
      </Stack>

      {/* Disconnected warning */}
      {!connected && (
        <Alert severity="warning">
          Connection lost. Information may be outdated. Reconnecting will be
          implemented later.
        </Alert>
      )}

      {/* Cancellation */}
      <Button
        variant="outlined"
        color="error"
        fullWidth
        size="large"
        disabled={!canCancel}
        onClick={() => setConfirmOpen(true)}
      >
        Cancel My Ticket
      </Button>

      {/* Temporary connection simulator */}
      <Box
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
          pt: 2,
        }}
      >
        <FormControlLabel
          control={
            <Switch
              checked={connected}
              onChange={(event) => setConnected(event.target.checked)}
            />
          }
          label="Simulate live connection (UI test)"
        />

        <Typography variant="caption" color="text.secondary" display="block">
          Demo tracking token: {trackingToken}
        </Typography>
      </Box>

      {/* Cancel confirmation dialog */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Cancel your ticket?</DialogTitle>

        <DialogContent>
          <Typography>
            This will remove your ticket from the waiting queue.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setConfirmOpen(false)} color="inherit">
            Keep Ticket
          </Button>

          <Button variant="contained" color="error" onClick={handleCancel}>
            Cancel Ticket
          </Button>
        </DialogActions>
      </Dialog>

      {/* Feedback */}
      <Snackbar
        open={Boolean(message)}
        autoHideDuration={3500}
        onClose={() => setMessage("")}
      >
        <Alert severity="info" onClose={() => setMessage("")}>
          {message}
        </Alert>
      </Snackbar>
    </Stack>
  );
}

export default TicketTrackingPage;
