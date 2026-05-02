import { useEffect, useState, useMemo } from "react";
import { fetchNotifications } from "../api/api";
import NotificationCard from "../components/NotificationCard";
import {
  Box,
  Typography,
  Chip,
  Skeleton,
  Alert,
  Fade,
  LinearProgress,
} from "@mui/material";
import { PriorityHighOutlined } from "@mui/icons-material";

const weight = { Placement: 3, Result: 2, Event: 1 };

export default function Priority() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [readIds, setReadIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("readNotifications")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const token = localStorage.getItem("authToken") || "";
        let res = await fetchNotifications(token);

        if (!Array.isArray(res)) {
          setError("Unexpected response. Please check your auth token.");
          return;
        }

        res.sort((a, b) => {
          if (weight[b.Type] !== weight[a.Type]) {
            return weight[b.Type] - weight[a.Type];
          }
          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        setData(res.slice(0, 10));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleMarkRead = (id) => {
    const updated = [...readIds, id];
    setReadIds(updated);
    localStorage.setItem("readNotifications", JSON.stringify(updated));
  };

  const enrichedData = useMemo(
    () => data.map((n) => ({ ...n, isRead: readIds.includes(n.ID) })),
    [data, readIds]
  );

  const weightColors = {
    Placement: "#6C63FF",
    Result: "#00BFA6",
    Event: "#FF6B6B",
  };

  return (
    <Box id="priority-page" sx={{ maxWidth: 800, mx: "auto", px: 2, py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
          <PriorityHighOutlined sx={{ fontSize: 32, color: "#FF6B6B" }} />
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, #E8E6F0 0%, #9E9AAF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Top 10 Priority
          </Typography>
        </Box>
        <Typography sx={{ color: "#6B6780", fontSize: "0.9rem" }}>
          Sorted by importance: Placement &gt; Result &gt; Event
        </Typography>
      </Box>

      {/* Weight Legend */}
      <Box
        sx={{
          mb: 3,
          p: 2.5,
          borderRadius: "16px",
          bgcolor: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Typography
          sx={{
            color: "#9E9AAF",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            mb: 1.5,
          }}
        >
          Priority Weights
        </Typography>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          {Object.entries(weight).map(([type, w]) => (
            <Box key={type} sx={{ flex: 1, minWidth: 120 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 0.5,
                }}
              >
                <Chip
                  label={type}
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    bgcolor: `${weightColors[type]}18`,
                    color: weightColors[type],
                    border: `1px solid ${weightColors[type]}30`,
                  }}
                />
                <Typography
                  sx={{ color: weightColors[type], fontSize: "0.8rem", fontWeight: 700 }}
                >
                  {w}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={(w / 3) * 100}
                sx={{
                  height: 4,
                  borderRadius: 2,
                  bgcolor: "rgba(255,255,255,0.04)",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 2,
                    bgcolor: weightColors[type],
                  },
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Error */}
      {error && (
        <Alert
          severity="warning"
          sx={{
            mb: 3,
            borderRadius: "12px",
            bgcolor: "rgba(255,152,0,0.08)",
            color: "#FFA726",
            border: "1px solid rgba(255,152,0,0.2)",
          }}
        >
          {error}
        </Alert>
      )}

      {/* Loading */}
      {loading && (
        <Box>
          {[...Array(4)].map((_, i) => (
            <Skeleton
              key={i}
              variant="rounded"
              height={100}
              sx={{
                mb: 2,
                borderRadius: "16px",
                bgcolor: "rgba(255,255,255,0.04)",
              }}
            />
          ))}
        </Box>
      )}

      {/* Notifications */}
      {!loading &&
        enrichedData.map((n, i) => (
          <Fade in timeout={300 + i * 100} key={n.ID}>
            <div>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                <Typography
                  sx={{
                    color: "#6B6780",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    width: 24,
                    textAlign: "center",
                  }}
                >
                  #{i + 1}
                </Typography>
              </Box>
              <NotificationCard n={n} onMarkRead={handleMarkRead} />
            </div>
          </Fade>
        ))}
    </Box>
  );
}
