import { Stack, Typography, TextField, MenuItem } from "@mui/material";

import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";

function ServiceSelector({ services = [], value, onChange, disabled = false }) {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" alignItems="center" spacing={1.5}>
        <LayersOutlinedIcon sx={{ color: "primary.main", fontSize: 27 }} />

        <Typography variant="h6" fontWeight={700}>
          Select Service
        </Typography>
      </Stack>

      <TextField
        select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        aria-label="Select service"
        slotProps={{
          select: { displayEmpty: true },
        }}
      >
        <MenuItem value="" disabled>
          Select a service
        </MenuItem>

        {services.map((service) => (
          <MenuItem key={service.id} value={service.id}>
            {service.name}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}

export default ServiceSelector;
