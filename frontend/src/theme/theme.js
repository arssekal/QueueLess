import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2563EB",
      dark: "#1D4ED8",
      light: "#EFF6FF",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#667085",
    },
    success: {
      main: "#067647",
    },
    warning: {
      main: "#B54708",
    },
    error: {
      main: "#B42318",
    },
    background: {
      default: "#F7F9FC",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#101828",
      secondary: "#667085",
    },
    divider: "#E4E7EC",
  },

  typography: {
    fontFamily: "Inter, sans-serif",
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 48,
          borderRadius: 12,
          padding: "12px 24px",
          fontSize: "0.95rem",
          fontWeight: 600,
          textTransform: "none",
        },
        containedPrimary: {
          boxShadow: "0 4px 12px rgba(37, 99, 235, 0.18)",
          "&:hover": {
            boxShadow: "0 6px 16px rgba(37, 99, 235, 0.25)",
          },
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        fullWidth: true,
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 52,
          borderRadius: 12,
          backgroundColor: "#FFFFFF",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#E4E7EC",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#98A2B3",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          border: "1px solid #E4E7EC",
          boxShadow: "0 8px 32px rgba(16, 24, 40, 0.06)",
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
          fontSize: "0.75rem",
        },
      },
    },
  },
});

export default theme;
