import { Box, Paper, Stack, Typography } from "@mui/material";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

function TicketSuccessAlert() {
  return (
    <Paper
      elevation={0}
      role="status"
      sx={{
        p: 2.5,
        bgcolor: "#E5F8EB",
        borderRadius: 3,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        <CheckCircleRoundedIcon
          sx={{
            color: "#12A150",
            fontSize: 42,
            flexShrink: 0,
          }}
        />

        <Box>
          <Typography fontWeight={800}>Ticket Issued Successfully!</Typography>

          <Typography variant="body2" color="text.secondary">
            Your queue ticket has been created.
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
}

export default TicketSuccessAlert;
