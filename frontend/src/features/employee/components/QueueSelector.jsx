import { Box, MenuItem, Stack, TextField, Typography } from "@mui/material";

import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";

function QueueSelector({ queues = [], value, onChange, disabled = false }) {
  return (
    <Stack spacing={1.5} sx={{ width: "100%" }}>
      <Stack direction="row" spacing={1} alignItems="center">
        <LayersOutlinedIcon sx={{ color: "primary.main" }} />

        <Typography fontWeight={700}>Service / Queue</Typography>
      </Stack>

      <TextField
        select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled || queues.length === 0}
        size="medium"
        slotProps={{
          select: { displayEmpty: true },
        }}
        aria-label="Select queue"
      >
        <MenuItem value="" disabled>
          Select a queue
        </MenuItem>

        {queues.map((queue) => (
          <MenuItem key={queue.id} value={queue.id}>
            {queue.name}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}

export default QueueSelector;
