import { useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";

import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { useOutletContext } from "react-router-dom";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { Button, Alert, Snackbar } from "@mui/material";

const drawerWidth = 260;

function EmployeeLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const employee = useOutletContext();
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    setLoggingOut(true);
    setLogoutError("");

    try {
      // Obtain a fresh CSRF token for the current session.
      const csrfResponse = await fetch("/api/auth/csrf", {
        credentials: "include",
      });

      if (!csrfResponse.ok) {
        throw new Error("Unable to get CSRF token");
      }

      const csrf = await csrfResponse.json();

      const response = await fetch("/logout", {
        method: "POST",
        credentials: "include",
        headers: {
          [csrf.headerName]: csrf.token,
        },
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      navigate("/employee/login", { replace: true });
    } catch {
      setLogoutError("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }

  const drawerContent = (
    <Box sx={{ height: "100%", bgcolor: "#FFFFFF" }}>
      {/* Brand */}
      <Box
        sx={{
          height: 72,
          display: "flex",
          alignItems: "center",
          px: 3,
          gap: 1.5,
        }}
      >
        <ConfirmationNumberOutlinedIcon
          sx={{ color: "primary.main", fontSize: 32 }}
        />

        <Typography variant="h6" fontWeight={800} letterSpacing="-0.5px">
          QueueLess
        </Typography>
      </Box>

      <Divider />

      {/* Navigation */}
      <List sx={{ px: 2, pt: 3 }}>
        <ListItemButton
          selected={location.pathname === "/employee/dashboard"}
          onClick={() => {
            navigate("/employee/dashboard");
            setMobileOpen(false);
          }}
          sx={{
            borderRadius: 2,
            mb: 1,
            "&.Mui-selected": {
              bgcolor: "primary.light",
              color: "primary.dark",
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            <DashboardRoundedIcon color="primary" />
          </ListItemIcon>

          <ListItemText primary="Dashboard" />
        </ListItemButton>
      </List>

      <Box sx={{ px: 3, mt: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Queue management controls will be added later.
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100dvh",
        bgcolor: "background.default",
      }}
    >
      {/* Mobile sidebar */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "1px solid #E4E7EC",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>

      {/* Right side */}
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: "background.paper",
            color: "text.primary",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Toolbar sx={{ minHeight: 72, gap: 2 }}>
            <IconButton
              edge="start"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              sx={{ display: { md: "none" } }}
            >
              <MenuRoundedIcon />
            </IconButton>

            <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1 }}>
              Queue Dashboard
            </Typography>

            {/* Decorative until notification logic exists */}
            <NotificationsNoneRoundedIcon sx={{ color: "text.secondary" }} />

            <Typography
              variant="body2"
              fontWeight={600}
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              {employee.fullName}
            </Typography>

            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: "primary.light",
                color: "primary.dark",
                fontWeight: 700,
              }}
            >
              {employee.fullName?.charAt(0).toUpperCase() ?? "E"}
            </Avatar>

            <Button
              variant="text"
              color="inherit"
              startIcon={<LogoutRoundedIcon />}
              disabled={loggingOut}
              onClick={handleLogout}
              sx={{
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              {loggingOut ? "Logging out..." : "Logout"}
            </Button>
          </Toolbar>
        </AppBar>

        <Snackbar
          open={Boolean(logoutError)}
          autoHideDuration={4000}
          onClose={() => setLogoutError("")}
        >
          <Alert severity="error" onClose={() => setLogoutError("")}>
            {logoutError}
          </Alert>
        </Snackbar>

        {/* Active employee page */}
        <Box
          component="main"
          sx={{
            p: { xs: 2, sm: 3, lg: 4 },
            maxWidth: 1500,
            mx: "auto",
          }}
        >
          <Outlet context={employee} />
        </Box>
      </Box>
    </Box>
  );
}

export default EmployeeLayout;
