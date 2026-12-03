import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  IconButton,
  InputAdornment,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import loginBackground from "../../../assets/images/login-background.svg";

import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [noticeOpen, setNoticeOpen] = useState(false);

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password.trim()) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);
    setLoginError("");

    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);

    try {
      // 1. Get the CSRF token
      const csrfResponse = await fetch("/api/auth/csrf", {
        credentials: "include",
      });

      if (!csrfResponse.ok) {
        throw new Error("Unable to initialize authentication.");
      }

      const csrf = await csrfResponse.json();

      // 2. Authenticate through Spring Security
      const response = await fetch("/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          [csrf.headerName]: csrf.token,
        },
        body: new URLSearchParams({
          username: email.trim(),
          password,
        }),
      });

      if (response.status === 401) {
        setLoginError("Invalid email or password.");
        return;
      }

      if (!response.ok) {
        throw new Error("Authentication failed.");
      }

      // 3. Verify the authenticated session
      const profileResponse = await fetch("/api/employees/me", {
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      });

      if (
        !profileResponse.ok ||
        !profileResponse.headers
          .get("content-type")
          ?.includes("application/json")
      ) {
        throw new Error("Unable to verify your session.");
      }

      // Authentication confirmed by the backend
      navigate("/employee/dashboard", { replace: true });
    } catch (error) {
      setLoginError(
        error.message === "Unable to verify your session."
          ? error.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        px: 2,
        py: 5,
        bgcolor: "#F4F8FF",
        backgroundImage: `url("${loginBackground}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        "@media (max-width:600px)": {
          backgroundImage: "none",
        },
      }}
    >
      {/* Main login card */}
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          width: "100%",
          maxWidth: 510,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: { xs: 3, sm: 4 },
            border: "1px solid rgba(219,234,254,0.85)",
            boxShadow: "0 20px 65px rgba(20,65,135,0.10)",
            bgcolor: "#FFFFFF",
          }}
        >
          <Stack spacing={3.5}>
            {/* Branding */}
            <Stack spacing={2} alignItems="center">
              {/* QueueLess logo and title */}
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1.5,
                    flexWrap: "nowrap",
                  }}
                >
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      flexShrink: 0,
                      borderRadius: 2.5,
                      background: "linear-gradient(135deg, #2677F7, #0344BD)",
                      color: "#FFFFFF",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <GroupsRoundedIcon sx={{ fontSize: 33 }} />
                  </Box>

                  <Typography
                    component="div"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "1.8rem", sm: "2.1rem" },
                      letterSpacing: "-1px",
                      lineHeight: 1.2,
                      whiteSpace: "nowrap",
                      color: "#101828",
                    }}
                  >
                    Queue
                    <Box component="span" sx={{ color: "primary.main" }}>
                      Less
                    </Box>
                  </Typography>
                </Box>
              </Box>

              <Chip
                icon={<BusinessCenterOutlinedIcon />}
                label="Employee Portal"
                sx={{
                  bgcolor: "#EFF6FF",
                  color: "#175CD3",
                  fontWeight: 600,
                  borderRadius: "999px",
                  "& .MuiChip-icon": {
                    color: "#2563EB",
                  },
                }}
              />
            </Stack>
            {/* Login form */}
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={2.5}>
                <Stack spacing={1}>
                  <Typography
                    component="label"
                    htmlFor="employee-email"
                    fontSize="0.9rem"
                    fontWeight={600}
                  >
                    Email
                  </Typography>

                  <TextField
                    id="employee-email"
                    type="email"
                    placeholder="Enter your work email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setErrors((prev) => ({ ...prev, email: "" }));
                    }}
                    autoComplete="username"
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailOutlinedIcon color="action" />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Stack>

                <Stack spacing={1}>
                  <Typography
                    component="label"
                    htmlFor="employee-password"
                    fontSize="0.9rem"
                    fontWeight={600}
                  >
                    Password
                  </Typography>

                  <TextField
                    id="employee-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        password: "",
                      }));
                    }}
                    autoComplete="current-password"
                    error={Boolean(errors.password)}
                    helperText={errors.password}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockOutlinedIcon color="action" />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              edge="end"
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                              aria-pressed={showPassword}
                            >
                              {showPassword ? (
                                <VisibilityOffOutlinedIcon />
                              ) : (
                                <VisibilityOutlinedIcon />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Stack>

                {loginError && <Alert severity="error">{loginError}</Alert>}

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={loading}
                  startIcon={<LoginRoundedIcon />}
                  sx={{
                    mt: 1,
                    py: 1.5,
                    borderRadius: 2.5,
                    background: "linear-gradient(135deg, #1769EE, #0645BF)",
                  }}
                >
                  {loading ? "Signing in..." : "Log In"}
                </Button>
              </Stack>
            </Box>

            <Typography
              variant="caption"
              color="text.secondary"
              textAlign="center"
            >
              Authorized employees only
            </Typography>
          </Stack>
        </Paper>
      </Container>

      <Snackbar
        open={noticeOpen}
        autoHideDuration={3500}
        onClose={() => setNoticeOpen(false)}
      >
        <Alert severity="info" onClose={() => setNoticeOpen(false)}>
          Form validated. Backend authentication is not connected yet.
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default LoginPage;
