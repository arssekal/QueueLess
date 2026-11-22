import { useState } from "react";

import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";

import CircleIcon from "@mui/icons-material/Circle";
import PauseCircleOutlinedIcon from "@mui/icons-material/PauseCircleOutlined";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";

function QueueStatusControl({ status, onStatusChange, disabled = false }) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const isOpen = status === "OPEN";
  const nextStatus = isOpen ? "CLOSED" : "OPEN";

  function handleConfirm() {
    onStatusChange(nextStatus);
    setDialogOpen(false);
  }

  return (
    <>
      <Box sx={{ width: "100%", minWidth: 0 }}>
        <Stack spacing={1.5} sx={{ width: "100%" }}>
          {/* Label */}
          <Typography fontWeight={700}>Queue Status</Typography>

          {/* Status and action */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            spacing={2}
            sx={{
              width: "100%",
              minHeight: 52,
              minWidth: 0,
            }}
          >
            {/* Status badge */}
            <Chip
              icon={<CircleIcon />}
              label={isOpen ? "OPEN" : "CLOSED"}
              sx={{
                flexShrink: 0,
                height: 38,
                borderRadius: "999px",
                fontWeight: 700,
                fontSize: "0.85rem",

                bgcolor: isOpen ? "#D1F5DD" : "#FEE4E2",
                color: isOpen ? "#067647" : "#B42318",

                "& .MuiChip-icon": {
                  color: "inherit",
                  fontSize: 11,
                  ml: 1.5,
                },

                "& .MuiChip-label": {
                  px: 1.5,
                },
              }}
            />

            {/* Open / Close button */}
            <Button
              variant="outlined"
              color={isOpen ? "error" : "success"}
              startIcon={
                isOpen ? <PauseCircleOutlinedIcon /> : <PlayCircleOutlinedIcon />
              }
              disabled={disabled}
              onClick={() => setDialogOpen(true)}
              sx={{
                flexShrink: 0,
                minWidth: 145,
                minHeight: 44,
                borderRadius: 2,
                fontWeight: 700,
                textTransform: "none",
                whiteSpace: "nowrap",
              }}
            >
              {isOpen ? "Close Queue" : "Open Queue"}
            </Button>
          </Stack>
        </Stack>
      </Box>

      {/* Confirmation dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        fullWidth
        maxWidth="xs"
        aria-labelledby="queue-status-dialog-title"
      >
        <DialogTitle id="queue-status-dialog-title">
          {isOpen ? "Close this queue?" : "Open this queue?"}
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            {isOpen
              ? "New visitors will no longer be able to join this queue. Existing tickets can still be served."
              : "Visitors will be able to request new tickets."}
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button color="inherit" onClick={() => setDialogOpen(false)}>
            Cancel
          </Button>

          <Button
            variant="contained"
            color={isOpen ? "error" : "success"}
            onClick={handleConfirm}
          >
            {isOpen ? "Close Queue" : "Open Queue"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default QueueStatusControl;
