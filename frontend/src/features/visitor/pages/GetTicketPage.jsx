import { useState } from "react";
import { Alert, Button, Snackbar, Stack } from "@mui/material";

import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";

import InstitutionSelector from "../components/InstitutionSelector";
import ServiceSelector from "../components/ServiceSelector";
import QueueAvailability from "../components/QueueAvailability";
import WaitingCountCard from "../components/WaitingCountCard";

const institutions = [
  {
    id: "city-office",
    name: "City Government Office",
    services: [
      {
        id: "documents",
        name: "Document Processing",
        status: "OPEN",
        waitingCount: 12,
      },
      {
        id: "certificates",
        name: "Certificates",
        status: "CLOSED",
        waitingCount: 4,
      },
    ],
  },
  {
    id: "university",
    name: "State University",
    services: [
      {
        id: "registration",
        name: "Student Registration",
        status: "OPEN",
        waitingCount: 7,
      },
    ],
  },
];

function GetTicketPage() {
  const [institutionId, setInstitutionId] = useState("city-office");
  const [serviceId, setServiceId] = useState("documents");
  const [noticeOpen, setNoticeOpen] = useState(false);

  const institution = institutions.find((item) => item.id === institutionId);

  const service = institution?.services.find((item) => item.id === serviceId);

  const isOpen = service?.status === "OPEN";

  function handleInstitutionChange(nextId) {
    setInstitutionId(nextId);
    setServiceId("");
  }

  function handleGetTicket() {
    // Backend integration comes later.
    setNoticeOpen(true);
  }

  return (
    <Stack spacing={3.5}>
      <InstitutionSelector
        institutions={institutions}
        value={institutionId}
        onChange={handleInstitutionChange}
      />

      <ServiceSelector
        services={institution?.services ?? []}
        value={serviceId}
        onChange={setServiceId}
        disabled={!institution}
      />

      {service && (
        <>
          <QueueAvailability status={service.status} />

          <WaitingCountCard count={service.waitingCount} />
        </>
      )}

      <Button
        variant="contained"
        size="large"
        fullWidth
        disabled={!isOpen}
        onClick={handleGetTicket}
        startIcon={<ConfirmationNumberOutlinedIcon />}
        sx={{
          py: 2,
          fontSize: "1.05rem",
          borderRadius: 3,
          background: "linear-gradient(135deg, #1368EE, #0645BA)",
          "&:hover": {
            background: "linear-gradient(135deg, #0755D6, #063A99)",
          },
        }}
      >
        Get My Ticket
      </Button>

      <Snackbar
        open={noticeOpen}
        autoHideDuration={3500}
        onClose={() => setNoticeOpen(false)}
      >
        <Alert severity="info" onClose={() => setNoticeOpen(false)}>
          Demo only. Ticket creation will be connected to the backend later.
        </Alert>
      </Snackbar>
    </Stack>
  );
}

export default GetTicketPage;
