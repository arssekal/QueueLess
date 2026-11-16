import { Stack, Typography, TextField, MenuItem } from "@mui/material";

import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";

function InstitutionSelector({ institutions, value, onChange }) {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" alignItems="center" spacing={1.5}>
        <AccountBalanceOutlinedIcon
          sx={{ color: "primary.main", fontSize: 27 }}
        />

        <Typography variant="h6" fontWeight={700}>
          Select Institution
        </Typography>
      </Stack>

      <TextField
        select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Select institution"
      >
        {institutions.map((institution) => (
          <MenuItem key={institution.id} value={institution.id}>
            {institution.name}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}

export default InstitutionSelector;
