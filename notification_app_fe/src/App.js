import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Tooltip,
  Chip,
} from "@mui/material";
import {
  NotificationsOutlined,
  PriorityHighOutlined,
  SettingsOutlined,
  KeyOutlined,
} from "@mui/icons-material";
import Home from "./pages/Home";
import Priority from "./pages/Priority";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0A0A12",
      paper: "#12121E",
    },
    primary: {
      main: "#6C63FF",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  shape: {
    borderRadius: 12,
  },
});

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [tokenDialog, setTokenDialog] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("authToken") || "");

  const isActive = (path) => location.pathname === path;

  const handleSaveToken = () => {
    localStorage.setItem("authToken", token);
    setTokenDialog(false);
    window.location.reload();
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(10,10,18,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1200,
            mx: "auto",
            width: "100%",
            px: { xs: 2, md: 3 },
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
            }}
            onClick={() => navigate("/")}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                background: "linear-gradient(135deg, #6C63FF, #4F46E5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <NotificationsOutlined sx={{ fontSize: 20, color: "#fff" }} />
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: "1.1rem",
                background: "linear-gradient(135deg, #E8E6F0, #9E9AAF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              CampusNotify
            </Typography>
          </Box>

          <Box sx={{ flex: 1 }} />

          {/* Nav Links */}
          <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
            <Button
              id="nav-home"
              onClick={() => navigate("/")}
              startIcon={<NotificationsOutlined sx={{ fontSize: "18px !important" }} />}
              sx={{
                color: isActive("/") ? "#6C63FF" : "#6B6780",
                fontWeight: 600,
                fontSize: "0.82rem",
                textTransform: "none",
                px: 2,
                py: 0.8,
                borderRadius: "10px",
                bgcolor: isActive("/") ? "rgba(108,99,255,0.1)" : "transparent",
                border: isActive("/")
                  ? "1px solid rgba(108,99,255,0.2)"
                  : "1px solid transparent",
                "&:hover": {
                  bgcolor: "rgba(108,99,255,0.08)",
                  color: "#6C63FF",
                },
              }}
            >
              All
            </Button>
            <Button
              id="nav-priority"
              onClick={() => navigate("/priority")}
              startIcon={<PriorityHighOutlined sx={{ fontSize: "18px !important" }} />}
              sx={{
                color: isActive("/priority") ? "#FF6B6B" : "#6B6780",
                fontWeight: 600,
                fontSize: "0.82rem",
                textTransform: "none",
                px: 2,
                py: 0.8,
                borderRadius: "10px",
                bgcolor: isActive("/priority")
                  ? "rgba(255,107,107,0.1)"
                  : "transparent",
                border: isActive("/priority")
                  ? "1px solid rgba(255,107,107,0.2)"
                  : "1px solid transparent",
                "&:hover": {
                  bgcolor: "rgba(255,107,107,0.08)",
                  color: "#FF6B6B",
                },
              }}
            >
              Priority
            </Button>

            <Tooltip title="Set Auth Token" arrow>
              <IconButton
                id="token-settings"
                onClick={() => setTokenDialog(true)}
                sx={{
                  ml: 1,
                  color: token ? "#00BFA6" : "#6B6780",
                  "&:hover": { bgcolor: "rgba(108,99,255,0.1)" },
                }}
              >
                <KeyOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
            {token && (
              <Chip
                label="Authenticated"
                size="small"
                sx={{
                  height: 22,
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  bgcolor: "rgba(0,191,166,0.12)",
                  color: "#00BFA6",
                  border: "1px solid rgba(0,191,166,0.25)",
                }}
              />
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Token Dialog */}
      <Dialog
        open={tokenDialog}
        onClose={() => setTokenDialog(false)}
        PaperProps={{
          sx: {
            bgcolor: "#12121E",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            minWidth: 400,
          },
        }}
      >
        <DialogTitle
          sx={{
            color: "#E8E6F0",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <SettingsOutlined sx={{ color: "#6C63FF" }} />
          Authorization Token
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#6B6780", fontSize: "0.85rem", mb: 2 }}>
            Enter your Bearer token to authenticate with the API.
          </Typography>
          <TextField
            id="auth-token-input"
            fullWidth
            label="Bearer Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Paste your token here..."
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                color: "#E8E6F0",
              },
              "& .MuiInputLabel-root": { color: "#6B6780" },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setTokenDialog(false)}
            sx={{ color: "#6B6780", textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            id="save-token-btn"
            onClick={handleSaveToken}
            variant="contained"
            sx={{
              bgcolor: "#6C63FF",
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "10px",
              "&:hover": { bgcolor: "#5B54E0" },
            }}
          >
            Save & Reload
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <BrowserRouter>
        <Box
          sx={{
            minHeight: "100vh",
            bgcolor: "#0A0A12",
            position: "relative",
            "&::before": {
              content: '""',
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "radial-gradient(ellipse at 20% 0%, rgba(108,99,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(255,107,107,0.05) 0%, transparent 60%)",
              pointerEvents: "none",
              zIndex: 0,
            },
          }}
        >
          <Box sx={{ position: "relative", zIndex: 1 }}>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/priority" element={<Priority />} />
            </Routes>
          </Box>
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
