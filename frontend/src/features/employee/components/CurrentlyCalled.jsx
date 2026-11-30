import { Box, Chip, Paper, Stack, Typography } from "@mui/material";

import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import VolumeUpOutlinedIcon from "@mui/icons-material/VolumeUpOutlined";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";

function CurrentlyCalled({ ticket = null, actions = null }) {
  const hasCalledTicket = ticket?.status === "CALLED";

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, sm: 3 },
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Stack spacing={3} sx={{ height: "100%" }}>
        <Stack direction="row" alignItems="flex-start" spacing={1.5}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              bgcolor: "#EFF6FF",
              color: "primary.main",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <CampaignOutlinedIcon />
          </Box>

          <Box>
            <Typography variant="h6" fontWeight={800}>
              Currently Called
            </Typography>

            <Typography variant="body2" color="text.secondary">
              The ticket currently being served.
            </Typography>
          </Box>
        </Stack>

        {hasCalledTicket ? (
          <Box
            sx={{
              minHeight: 190,
              borderRadius: 3,
              bgcolor: "#EFF6FF",
              background: "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              px: 2,
              py: 3,
            }}
          >
            <Typography
              component="p"
              sx={{
                color: "#0B2E69",
                fontWeight: 900,
                fontSize: {
                  xs: "clamp(2.5rem, 10vw, 4rem)",
                  md: "clamp(3rem, 5vw, 5rem)",
                },
                lineHeight: 1.1,
                letterSpacing: "-2px",
                fontVariantNumeric: "tabular-nums",
                overflowWrap: "anywhere",
                textAlign: "center",
              }}
            >
              {ticket.displayNumber ?? ticket.ticketNumber}
            </Typography>

            <Chip
              icon={<VolumeUpOutlinedIcon />}
              label="CALLED"
              sx={{
                height: 36,
                borderRadius: "999px",
                bgcolor: "#BFDBFE",
                color: "#0759CC",
                fontWeight: 800,
                "& .MuiChip-icon": {
                  color: "inherit",
                },
              }}
            />
          </Box>
        ) : (
          <Box
            sx={{
              minHeight: 190,
              borderRadius: 3,
              border: "1px dashed",
              borderColor: "divider",
              bgcolor: "background.default",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
              px: 2,
              py: 3,
              textAlign: "center",
            }}
          >
            <ConfirmationNumberOutlinedIcon
              sx={{ color: "text.disabled", fontSize: 42 }}
            />

            <Typography fontWeight={700}>No ticket currently called</Typography>

            <Typography variant="body2" color="text.secondary">
              The next waiting visitor can be called.
            </Typography>
          </Box>
        )}
        {actions && <Box sx={{ mt: "auto", pt: 1 }}>{actions}</Box>}
      </Stack>
    </Paper>
  );
}

export default CurrentlyCalled;
