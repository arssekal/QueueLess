import { useEffect, useState } from "react";
import { Box, CircularProgress } from "@mui/material";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedEmployeeRoute() {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function checkSession() {
      try {
        const response = await fetch("/api/employees/me", {
          credentials: "include",
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        const isJson = response.headers
          .get("content-type")
          ?.includes("application/json");

        if (!controller.signal.aborted) {
          setStatus(response.ok && isJson ? "authenticated" : "unauthorized");
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus("unauthorized");
        }
      }
    }

    checkSession();

    return () => controller.abort();
  }, []);

  if (status === "loading") {
    return (
      <Box
        sx={{
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <CircularProgress aria-label="Checking employee session" />
      </Box>
    );
  }

  if (status === "unauthorized") {
    return <Navigate to="/employee/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedEmployeeRoute;
