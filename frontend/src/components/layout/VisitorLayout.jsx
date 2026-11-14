
import {
  Box,
  Container,
  Stack,
  Typography,
} from "@mui/material";

import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import ConfirmationNumberRoundedIcon from "@mui/icons-material/ConfirmationNumberRounded";
import { Outlet } from "react-router-dom";

function VisitorLayout({ children }) {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#FFFFFF",
        overflowX: "hidden",
      }}
    >
      {/* BLUE HEADER */}
      <Box
        component="header"
        sx={{
          position: "relative",
          flexShrink: 0,
          overflow: "hidden",
          color: "#FFFFFF",
          background:
            "linear-gradient(135deg, #2878F3 0%, #0753C9 65%, #063A99 100%)",
          pt: { xs: 5, sm: 6 },
          pb: { xs: 10, sm: 11 },
        }}
      >
        <Container
          maxWidth="sm"
          sx={{ position: "relative", zIndex: 1 }}
        >
          <Stack spacing={2.5}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  bgcolor: "#FFFFFF",
                  color: "primary.main",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                }}
              >
                <GroupsRoundedIcon sx={{ fontSize: 30 }} />
              </Box>

              <Typography
                variant="h4"
                fontWeight={800}
                letterSpacing="-1px"
              >
                QueueLess
              </Typography>
            </Stack>

            <Typography
              sx={{
                maxWidth: 340,
                fontSize: { xs: "1rem", sm: "1.125rem" },
                lineHeight: 1.5,
                opacity: 0.95,
              }}
            >
              Digital queue management for faster,
              simpler, and more convenient services.
            </Typography>
          </Stack>
        </Container>

        {/* Header decoration */}
        <ConfirmationNumberRoundedIcon
          aria-hidden="true"
          sx={{
            position: "absolute",
            right: -18,
            bottom: 22,
            fontSize: 100,
            opacity: 0.18,
            transform: "rotate(-20deg)",
          }}
        />

        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            width: 340,
            height: 180,
            right: -90,
            bottom: -125,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.08)",
          }}
        />
      </Box>

      {/* WHITE CONTENT AREA */}
      <Box
        component="main"
        sx={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          bgcolor: "#FFFFFF",
          borderRadius: "28px 28px 0 0",
          mt: "-32px",
          px: { xs: 2.5, sm: 3 },
          pt: 4,
          pb: 4,
        }}
      >
        <Container maxWidth="sm" disableGutters>
          {children ?? <Outlet />}
        </Container>
      </Box>

      {/* BOTTOM WAVE */}
      <Box
        component="footer"
        aria-hidden="true"
        sx={{
          flexShrink: 0,
          height: 56,
          width: "100%",
          lineHeight: 0,
          overflow: "hidden",
        }}
      >
        <Box
          component="svg"
          viewBox="0 0 390 56"
          preserveAspectRatio="none"
          sx={{
            display: "block",
            width: "100%",
            height: "100%",
          }}
        >
          <path
            d="M0 18 C90 -12, 180 68, 280 35 S360 12, 390 8 L390 56 L0 56 Z"
            fill="#E6F0FF"
          />
        </Box>
      </Box>
    </Box>
  );
}

export default VisitorLayout;