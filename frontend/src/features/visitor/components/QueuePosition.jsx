
import {
  Box,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";

function QueuePosition({ peopleAhead, nowServing }) {
  const items = [
    {
      label: "People Ahead",
      value: peopleAhead ?? "—",
      icon: <GroupsRoundedIcon />,
    },
    {
      label: "Now Serving",
      value: nowServing ?? "—",
      icon: <CampaignRoundedIcon />,
    },
  ];

  return (
    <Stack spacing={2}>
      {items.map((item) => (
        <Paper
          key={item.label}
          elevation={0}
          sx={{
            p: 2.5,
            border: "1px solid #BFDBFE",
            borderRadius: 3,
            background:
              "linear-gradient(135deg, #FFFFFF, #EFF6FF)",
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
          >
            <Box
              sx={{
                width: 58,
                height: 58,
                bgcolor: "#DBEAFE",
                borderRadius: 2.5,
                color: "primary.main",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}
            >
              {item.icon}
            </Box>

            <Box>
              <Typography color="text.secondary">
                {item.label}
              </Typography>

              <Typography
                variant="h5"
                fontWeight={800}
                color="text.primary"
              >
                {item.value}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      ))}
    </Stack>
  );
}

export default QueuePosition;
