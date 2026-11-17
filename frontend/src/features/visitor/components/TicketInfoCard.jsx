import { Box, Paper, Stack, Typography } from "@mui/material";

function TicketInfoCard({ icon, label, value }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        border: "1px solid #BFDBFE",
        background: "linear-gradient(135deg, #FFFFFF, #EFF6FF)",
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        spacing={2}
      >
        {/* Icon */}
        <Box
          sx={{
            width: 56,
            height: 56,
            flexShrink: 0,
            borderRadius: 2.5,
            bgcolor: "#DBEAFE",
            color: "primary.main",
            display: "grid",
            placeItems: "center",
          }}
        >
          {icon}
        </Box>

        {/* Text */}
        <Box sx={{ minWidth: 0 }}>
          <Typography color="text.secondary">{label}</Typography>

          <Typography
            fontWeight={700}
            sx={{
              fontSize: "1.1rem",
              overflowWrap: "anywhere",
            }}
          >
            {value}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
}

export default TicketInfoCard;
