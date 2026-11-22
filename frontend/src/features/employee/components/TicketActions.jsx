import { Button, Stack } from "@mui/material";

import SkipNextOutlinedIcon from "@mui/icons-material/SkipNextOutlined";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";

function TicketActions({
  currentlyCalled = null,
  hasWaitingTickets = false,
  loading = false,
  onCallNext,
  onComplete,
  onSkip,
}) {
  const hasActiveTicket = currentlyCalled?.status === "CALLED";

  const canCallNext = !hasActiveTicket && hasWaitingTickets && !loading;

  const canProcess = hasActiveTicket && !loading;

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
      sx={{ width: "100%" }}
    >
      <Button
        variant="contained"
        startIcon={<CampaignOutlinedIcon />}
        disabled={!canCallNext}
        onClick={onCallNext}
        fullWidth
        sx={{
          flex: 1,
          minWidth: 0,
          whiteSpace: "nowrap",
        }}
      >
        Call Next
      </Button>

      <Button
        variant="contained"
        color="success"
        startIcon={<CheckRoundedIcon />}
        disabled={!canProcess}
        onClick={onComplete}
        fullWidth
        sx={{
          flex: 1,
          minWidth: 0,
          whiteSpace: "nowrap",
        }}
      >
        Complete
      </Button>

      <Button
        variant="outlined"
        color="error"
        startIcon={<SkipNextOutlinedIcon />}
        disabled={!canProcess}
        onClick={onSkip}
        fullWidth
        sx={{
          flex: 1,
          minWidth: 0,
          whiteSpace: "nowrap",
        }}
      >
        Skip
      </Button>
    </Stack>
  );
}

export default TicketActions;