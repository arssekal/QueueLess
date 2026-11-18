import { BrowserRouter, Routes, Route } from "react-router-dom";

import VisitorLayout from "./components/layout/VisitorLayout";

import GetTicketPage from "./features/visitor/pages/GetTicketPage";
import TicketConfirmationPage from "./features/visitor/pages/TicketConfirmationPage";
import TicketTrackingPage from "./features/visitor/pages/TicketTrackingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<VisitorLayout />}>
          <Route index element={<GetTicketPage />} />

          <Route
            path="ticket/confirmation"
            element={<TicketConfirmationPage />}
          />

          <Route
            path="ticket/:trackingToken"
            element={<TicketTrackingPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
