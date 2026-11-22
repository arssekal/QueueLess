import { Box, Paper, Stack, Typography } from "@mui/material";

import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import SkipNextOutlinedIcon from "@mui/icons-material/SkipNextOutlined";

const variants = {
  waiting: {
    label: "Waiting",
    description: "Tickets in queue",
    color: "#2563EB",
    background: "#DBEAFE",
    icon: GroupsOutlinedIcon,
  },
  completed: {
    label: "Completed",
    description: "Tickets completed",
    color: "#067647",
    background: "#DCFCE7",
    icon: CheckCircleOutlinedIcon,
  },
  skipped: {
    label: "Skipped",
    description: "Tickets skipped",
    color: "#B54708",
    background: "#FFEDD5",
    icon: SkipNextOutlinedIcon,
  },
};

function StatsCard({ type, value = 0 }) {
  const config = variants[type];

  if (!config) {
    return null;
  }

  const IconComponent = config.icon;

  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        p: 3,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        <Box
          sx={{
            width: 64,
            height: 64,
            flexShrink: 0,
            borderRadius: 3,
            bgcolor: config.background,
            color: config.color,
            display: "grid",
            placeItems: "center",
          }}
        >
          <IconComponent sx={{ fontSize: 32 }} />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography fontWeight={600} color="text.primary">
            {config.label}
          </Typography>

          <Typography
            variant="h4"
            fontWeight={800}
            sx={{ fontVariantNumeric: "tabular-nums" }}
          >
            {value}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {config.description}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
}

export default StatsCard;
