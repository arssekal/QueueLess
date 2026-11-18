import { Box, Chip } from "@mui/material";

function ConnectionStatus({ connected = true }) {
  return (
    <Chip
      icon={
        <Box
          component="span"
          sx={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            backgroundColor: connected ? "#16A34A" : "#DC2626",
            flexShrink: 0,

            ...(connected && {
              animation: "livePulse 1.8s ease-in-out infinite",
              "@keyframes livePulse": {
                "0%, 100%": {
                  boxShadow: "0 0 0 0 rgba(22,163,74,0.4)",
                  opacity: 1,
                },
                "50%": {
                  boxShadow: "0 0 0 6px rgba(22,163,74,0)",
                  opacity: 0.75,
                },
              },
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }),
          }}
        />
      }
      label={connected ? "Live" : "Disconnected"}
      sx={{
        bgcolor: connected ? "#DCFCE7" : "#FEE2E2",
        color: connected ? "#15803D" : "#B91C1C",
        fontWeight: 700,
        borderRadius: "999px",
        height: 36,
        flexShrink: 0,
        "& .MuiChip-icon": {
          ml: 1.5,
          mr: -0.5,
        },
        "& .MuiChip-label": {
          px: 1.5,
        },
      }}
    />
  );
}

export default ConnectionStatus;
