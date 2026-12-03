import { BrowserRouter, Routes, Route } from "react-router-dom";

import VisitorLayout from "./components/layout/VisitorLayout";

import GetTicketPage from "./features/visitor/pages/GetTicketPage";
import TicketConfirmationPage from "./features/visitor/pages/TicketConfirmationPage";
import TicketTrackingPage from "./features/visitor/pages/TicketTrackingPage";

import EmployeeLayout from "./components/layout/EmployeeLayout";
import DashboardPage from "./features/employee/pages/DashboardPage";
import LoginPage from "./features/employee/pages/LoginPage";

import ProtectedEmployeeRoute from "./features/employee/components/ProtectedEmployeeRoute";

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

        <Route element={<ProtectedEmployeeRoute />}>
          <Route path="employee" element={<EmployeeLayout />}>
            <Route path="dashboard" element={<DashboardPage />} />
          </Route>
        </Route>

        <Route path="/employee/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
