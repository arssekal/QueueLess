import { Typography } from "@mui/material";
import VisitorLayout from "./components/layout/VisitorLayout";

function App() {
  return (
    <VisitorLayout>
      <Typography variant="h6" fontWeight={700}>
        Select Institution
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 2 }}>
        Institution and service selection will go here.
      </Typography>
    </VisitorLayout>
  );
}

export default App;