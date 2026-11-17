import { Box, Chip, Paper, Stack, Typography } from "@mui/material";

import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";

import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";

import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

// Ticket status configuration
const statusConfig = {
  WAITING: {
    bg: "#DBEAFE",
    text: "#0759CC",
    icon: <AccessTimeRoundedIcon />,
  },
  CALLED: {
    bg: "#D1F5DD",
    text: "#067647",
    icon: <CampaignRoundedIcon />,
  },
  COMPLETED: {
    bg: "#D1F5DD",
    text: "#067647",
    icon: <CheckCircleRoundedIcon />,
  },
  SKIPPED: {
    bg: "#FEE4E2",
    text: "#B42318",
    icon: <CancelOutlinedIcon />,
  },
  CANCELLED: {
    bg: "#F2F4F7",
    text: "#667085",
    icon: <CancelOutlinedIcon />,
  },
};

function TicketCard({ ticketNumber, status }) {
  const currentStatus = statusConfig[status] ?? statusConfig.WAITING;

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",

        px: { xs: 2, sm: 3 },
        pt: 4,
        pb: 5,

        borderRadius: 4,
        border: "1px solid #BFDBFE",

        background: "linear-gradient(135deg, #F8FBFF 0%, #DBEAFE 100%)",

        boxShadow: "0 6px 18px rgba(37, 99, 235, 0.12)",
      }}
    >
      <Stack
        direction="column"
        spacing={2.5}
        alignItems="center"
        justifyContent="center"
        sx={{
          width: "100%",
          minWidth: 0,
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              mx: "auto",
            }}
          >
            <ConfirmationNumberOutlinedIcon
              sx={{
                fontSize: 28,
                color: "primary.main",
                flexShrink: 0,
              }}
            />

            <Typography
              component="span"
              sx={{
                color: "text.secondary",
                fontWeight: 600,
                lineHeight: 1.4,
                whiteSpace: "nowrap",
              }}
            >
              Your Ticket Number
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            width: "100%",
            minWidth: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography
            component="h2"
            sx={{
              width: "100%",
              textAlign: "center",

              fontSize: {
                xs: "clamp(2.5rem, 12vw, 4rem)",
                sm: "5rem",
              },

              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-2px",
              color: "#061C42",

              fontVariantNumeric: "tabular-nums",
              overflowWrap: "anywhere",
            }}
          >
            {ticketNumber}
          </Typography>
        </Box>

        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Chip
            icon={currentStatus.icon}
            label={status}
            sx={{
              alignSelf: "center",
              height: 42,
              px: 1.5,

              bgcolor: currentStatus.bg,
              color: currentStatus.text,

              borderRadius: "999px",

              fontWeight: 800,
              fontSize: "0.95rem",

              "& .MuiChip-icon": {
                color: currentStatus.text,
                fontSize: 22,
                ml: 0.5,
              },

              "& .MuiChip-label": {
                px: 1,
                textAlign: "center",
              },
            }}
          />
        </Box>
      </Stack>

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 16,
          borderBottom: "2px dashed #BFDBFE",
          pointerEvents: "none",
        }}
      />
    </Paper>
  );
}

export default TicketCard;
