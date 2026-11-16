import { Chip, Paper, Stack, Typography } from "@mui/material";

function QueueAvailability({ status }) {
  const isOpen = status === "OPEN";

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        bgcolor: isOpen ? "#EAF9EF" : "#FEF3F2",
        borderRadius: 3,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        <Chip
          label={isOpen ? "● OPEN" : "● CLOSED"}
          sx={{
            bgcolor: isOpen ? "#D1F5DD" : "#FEE4E2",
            color: isOpen ? "#067647" : "#B42318",
            fontWeight: 700,
            fontSize: "0.9rem",
            height: 38,
            borderRadius: 3,
          }}
        />

        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            alignSelf: "stretch",
            fontSize: "0.9rem",
            lineHeight: 1.5,
            color: "text.primary",
          }}
        >
          {isOpen
            ? "Queue is now accepting visitors."
            : "This queue is currently closed."}
        </Typography>
      </Stack>
    </Paper>
  );
}

export default QueueAvailability;
