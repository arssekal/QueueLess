import { useState } from "react";
import { Alert, Button, Snackbar, Stack } from "@mui/material";

import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";

import TicketCard from "../components/TicketCard";
import TicketInfoCard from "../components/TicketInfoCard";
import TicketSuccessAlert from "../components/TicketSuccessAlert";

import { useNavigate } from "react-router-dom";

const mockTicket = {
  ticketNumber: "A-006",
  status: "WAITING",
  serviceName: "Student Certificates",
  peopleAhead: 12,
  trackingToken: "demo-token-123",
};

function TicketConfirmationPage({ ticket = mockTicket }) {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const trackingUrl = `${window.location.origin}/ticket/${ticket.trackingToken}`;

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(trackingUrl);
      setMessage("Tracking link copied!");
    } catch {
      setMessage("Unable to copy the tracking link.");
    }
  }

  function handleTrackTicket() {
    navigate(`/ticket/${encodeURIComponent(ticket.trackingToken)}`);
  }

  return (
    <Stack spacing={3}>
      <TicketSuccessAlert />

      <TicketCard ticketNumber={ticket.ticketNumber} status={ticket.status} />

      <TicketInfoCard
        icon={<LayersOutlinedIcon sx={{ fontSize: 30 }} />}
        label="Service"
        value={ticket.serviceName}
      />

      <TicketInfoCard
        icon={<GroupsRoundedIcon sx={{ fontSize: 30 }} />}
        label="People Ahead of You"
        value={ticket.peopleAhead}
      />

      <Stack spacing={1.5}>
        <Button
          variant="contained"
          fullWidth
          size="large"
          startIcon={<TrendingUpRoundedIcon />}
          onClick={handleTrackTicket}
          sx={{ py: 1.8, fontSize: "1rem" }}
        >
          Track My Ticket
        </Button>

        <Button
          variant="outlined"
          fullWidth
          size="large"
          startIcon={<LinkRoundedIcon />}
          onClick={handleCopyLink}
          sx={{ py: 1.8, fontSize: "1rem" }}
        >
          Copy Tracking Link
        </Button>
      </Stack>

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

export default TicketConfirmationPage;
