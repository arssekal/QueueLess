import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

function App() {
  return (
    <Box sx={{ maxWidth: 440, mx: "auto", p: 3, mt: 5 }}>
      <Card>
        <CardContent>
          <Stack spacing={3}>
            <Typography variant="h4" fontWeight={700}>
              QueueLess
            </Typography>

            <Typography color="text.secondary">
              Join a queue without waiting in line.
            </Typography>

            <TextField
              select
              label="Institution"
              defaultValue=""
              slotProps={{ select: { native: true } }}
            >
              <option value="" disabled />
              <option value="university">
                University
              </option>
              <option value="hospital">
                Hospital
              </option>
            </TextField>

            <TextField
              select
              label="Service"
              defaultValue=""
              slotProps={{ select: { native: true } }}
            >
              <option value="" disabled />
              <option value="registration">
                Registration
              </option>
            </TextField>

            <Stack direction="row" alignItems="center"
              justifyContent="space-between">
              <Chip label="OPEN" color="success" />
              <Typography variant="body2">
                12 people waiting
              </Typography>
            </Stack>

            <Button variant="contained" size="large">
              Get My Ticket
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

export default App;
