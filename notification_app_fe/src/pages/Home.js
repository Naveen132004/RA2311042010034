import { useEffect, useState, useMemo } from "react";
import { fetchNotifications } from "../api/api";
import NotificationCard from "../components/NotificationCard";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
  Pagination,
  Chip,
  Skeleton,
  Alert,
  Fade,
} from "@mui/material";
import {
  SearchOutlined,
  FilterListOutlined,
  NotificationsActiveOutlined,
} from "@mui/icons-material";

const ITEMS_PER_PAGE = 6;

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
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
        const res = await fetchNotifications(token);
        if (Array.isArray(res)) {
          setData(res);
        } else {
          setError("Unexpected response format. Please check your auth token.");
        }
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

  const filtered = useMemo(() => {
    let result = enrichedData;
    if (filter !== "All") {
      result = result.filter((n) => n.Type === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (n) =>
          n.Message?.toLowerCase().includes(q) ||
          n.Type?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [enrichedData, filter, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const unreadCount = enrichedData.filter((n) => !n.isRead).length;
  const typeCounts = useMemo(() => {
    const counts = { All: data.length, Placement: 0, Result: 0, Event: 0 };
    data.forEach((n) => {
      if (counts[n.Type] !== undefined) counts[n.Type]++;
    });
    return counts;
  }, [data]);

  const handleFilterChange = (_, val) => {
    if (val !== null) {
      setFilter(val);
      setPage(1);
    }
  };

  return (
    <Box id="home-page" sx={{ maxWidth: 800, mx: "auto", px: 2, py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
          <NotificationsActiveOutlined
            sx={{ fontSize: 32, color: "#6C63FF" }}
          />
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, #E8E6F0 0%, #9E9AAF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            All Notifications
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography sx={{ color: "#6B6780", fontSize: "0.9rem" }}>
            {data.length} total notifications
          </Typography>
          {unreadCount > 0 && (
            <Chip
              label={`${unreadCount} unread`}
              size="small"
              sx={{
                height: 22,
                fontSize: "0.7rem",
                fontWeight: 600,
                bgcolor: "rgba(108,99,255,0.15)",
                color: "#6C63FF",
                border: "1px solid rgba(108,99,255,0.3)",
              }}
            />
          )}
        </Box>
      </Box>

      {/* Search & Filter */}
      <Box sx={{ mb: 3 }}>
        <TextField
          id="search-notifications"
          fullWidth
          placeholder="Search notifications..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchOutlined sx={{ color: "#6B6780" }} />
              </InputAdornment>
            ),
          }}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              borderRadius: "14px",
              bgcolor: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#E8E6F0",
              "&:hover": {
                border: "1px solid rgba(108,99,255,0.3)",
              },
              "&.Mui-focused": {
                border: "1px solid rgba(108,99,255,0.5)",
              },
              "& fieldset": { border: "none" },
            },
            "& input::placeholder": { color: "#6B6780", opacity: 1 },
          }}
        />

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <FilterListOutlined sx={{ color: "#6B6780", fontSize: 20 }} />
          <ToggleButtonGroup
            id="filter-buttons"
            value={filter}
            exclusive
            onChange={handleFilterChange}
            size="small"
            sx={{
              gap: 0.5,
              "& .MuiToggleButton-root": {
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "10px !important",
                color: "#6B6780",
                fontSize: "0.78rem",
                fontWeight: 500,
                textTransform: "capitalize",
                px: 2,
                py: 0.5,
                "&.Mui-selected": {
                  bgcolor: "rgba(108,99,255,0.15)",
                  color: "#6C63FF",
                  border: "1px solid rgba(108,99,255,0.3)",
                  "&:hover": { bgcolor: "rgba(108,99,255,0.2)" },
                },
                "&:hover": { bgcolor: "rgba(255,255,255,0.04)" },
              },
            }}
          >
            {["All", "Placement", "Result", "Event"].map((t) => (
              <ToggleButton key={t} value={t}>
                {t}
                <Chip
                  label={typeCounts[t]}
                  size="small"
                  sx={{
                    ml: 0.8,
                    height: 18,
                    fontSize: "0.65rem",
                    bgcolor: "rgba(255,255,255,0.06)",
                    color: "inherit",
                    "& .MuiChip-label": { px: 0.6 },
                  }}
                />
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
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
      {!loading && paginated.length === 0 && (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Typography sx={{ color: "#6B6780", fontSize: "1.1rem" }}>
            No notifications found
          </Typography>
        </Box>
      )}

      {!loading &&
        paginated.map((n, i) => (
          <Fade in timeout={300 + i * 100} key={n.ID}>
            <div>
              <NotificationCard n={n} onMarkRead={handleMarkRead} />
            </div>
          </Fade>
        ))}

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination
            id="pagination"
            count={totalPages}
            page={page}
            onChange={(_, v) => setPage(v)}
            sx={{
              "& .MuiPaginationItem-root": {
                color: "#6B6780",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.06)",
                "&:hover": { bgcolor: "rgba(108,99,255,0.1)" },
                "&.Mui-selected": {
                  bgcolor: "rgba(108,99,255,0.2)",
                  color: "#6C63FF",
                  border: "1px solid rgba(108,99,255,0.3)",
                  "&:hover": { bgcolor: "rgba(108,99,255,0.25)" },
                },
              },
            }}
          />
        </Box>
      )}
    </Box>
  );
}
