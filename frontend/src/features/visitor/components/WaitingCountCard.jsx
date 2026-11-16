import { Box, Stack, Typography } from "@mui/material";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";

function WaitingCountCard({ count = 0 }) {
  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: "#EFF6FF",
        border: "1px solid #DBEAFE",
        borderRadius: 3,
        px: 3,
        py: 3,
        textAlign: "center",
      }}
    >
      <Stack spacing={1.5} alignItems="center" justifyContent="center">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
            }}
          >
            <GroupsOutlinedIcon
              sx={{
                fontSize: 22,
                color: "primary.main",
                flexShrink: 0,
              }}
            />

            <Typography
              component="span"
              sx={{
                fontSize: "1rem",
                fontWeight: 600,
                color: "text.secondary",
                lineHeight: 1,
              }}
            >
              People Waiting
            </Typography>
          </Box>
        </Box>

        <Typography
          sx={{
            fontSize: { xs: "3.5rem", sm: "4rem" },
            lineHeight: 1,
            fontWeight: 800,
            letterSpacing: "-2px",
            color: "primary.main",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {count}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Currently in this queue
        </Typography>
      </Stack>
    </Box>
  );
}

export default WaitingCountCard;
