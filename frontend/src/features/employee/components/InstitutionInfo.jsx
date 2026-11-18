
import {
  Box,
  Stack,
  Typography,
} from "@mui/material";

import AccountBalanceOutlinedIcon from
  "@mui/icons-material/AccountBalanceOutlined";
import LockOutlinedIcon from
  "@mui/icons-material/LockOutlined";

function InstitutionInfo({ institutionName }) {
  return (
    <Stack spacing={1.5}>
      <Typography fontWeight={700}>
        Institution
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          minHeight: 52,
          px: 2,
          bgcolor: "#F2F4F7",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
        }}
      >
        <AccountBalanceOutlinedIcon color="primary" />

        <Typography
          fontWeight={600}
          sx={{ flex: 1, minWidth: 0 }}
          noWrap
        >
          {institutionName}
        </Typography>

        <LockOutlinedIcon
          sx={{ fontSize: 18, color: "text.secondary" }}
        />
      </Box>
    </Stack>
  );
}

export default InstitutionInfo;
