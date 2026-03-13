import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#E00702",
    },
    secondary: {
      main: "#F6F4EE",
    },
    background: {
      default: "#ffffff",
      paper: "#f6f7f8",
    },
    text: {
      primary: "#ffffff",
      secondary: "#000000",
    },
  },

  typography: {
    fontFamily: `"Urbanist", sans-serif`,
    h2: {
      fontWeight: 700,
      color: "#fff",
      fontSize: "90px",
    },
    h3: {
      fontWeight: 400,
      color: "#000",
      fontSize: "55px",
    },
    h6: {
      fontWeight: 600,
      fontSize: "22px",
      color: "#000000",
    },
    subtitle1: {
      fontSize: "18px",
      fontWeight: 400,
      lineHeight: 1.2,
      color: "#000"
    },
    body2: {
      fontSize: "14px",
      color: "#fff"

    },
    body1: {
      fontSize: "16px",
      color: "#898989"
    },
  },

  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "rgba(0,0,0,0.35)",
          backdropFilter: "blur(6px)",
          borderRadius: 0,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: `"Outfit", sans-serif`,
          fontWeight: 400,
          textTransform: "none",
          borderRadius: 7,
          fontSize: 13,
        },

        containedSecondary: {
          // backgroundColor: "#121A1D",
          color: "#ffffff",
          border: "none",
          padding: "8px 16px",
          borderRadius: 6,
          cursor: "pointer",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid #A9A9A9",
          backgroundColor: "#fff",

        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "2px solid #000",
          backgroundColor: "#fff",
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& input, & textarea": {
            color: "#000",
          },
          "& .MuiInputBase-input": {
            color: "#000",
          },
          "& .MuiInputLabel-root": {
            color: "#000",
          },
          "&.Mui-checked": {
            color: "primary.main",
          },
        },
      },
    },

    MuiPaginationItem: {
      styleOverrides: {
        root: {
          color: "#000",
        },
        selected: {
          backgroundColor: "#E00702",
          color: "#fff",
        },
      },
    },
  },
});

export default theme;
