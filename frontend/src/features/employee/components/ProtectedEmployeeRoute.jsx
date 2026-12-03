import { useEffect, useState } from "react";
import { Box, CircularProgress } from "@mui/material";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedEmployeeRoute() {
  const [session, setSession] = useState({
    status: "loading",
    employee: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function checkSession() {
      try {
        const response = await fetch("/api/employees/me", {
          credentials: "include",
          signal: controller.signal,
          headers: {
            Accept: "application/json",
          },
        });

        const isJson = response.headers
          .get("content-type")
          ?.includes("application/json");

        if (!response.ok || !isJson) {
          throw new Error("Unauthenticated");
        }

        const employee = await response.json();

        if (!controller.signal.aborted) {
          setSession({
            status: "authenticated",
            employee,
          });
        }
      } catch {
        if (!controller.signal.aborted) {
          setSession({
            status: "unauthorized",
            employee: null,
          });
        }
      }
    }

    checkSession();

    return () => controller.abort();
  }, []);

  if (session.status === "loading") {
    return (
      <Box
        sx={{
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (session.status === "unauthorized") {
    return <Navigate to="/employee/login" replace />;
  }

  return <Outlet context={session.employee} />;
}

export default ProtectedEmployeeRoute;
