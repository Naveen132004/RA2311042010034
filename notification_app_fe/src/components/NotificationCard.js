import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Work,
  EmojiEventsOutlined,
  SchoolOutlined,
  MarkEmailReadOutlined,
  FiberManualRecord,
} from "@mui/icons-material";

const typeConfig = {
  Placement: {
    color: "#6C63FF",
    bg: "linear-gradient(135deg, rgba(108,99,255,0.12) 0%, rgba(108,99,255,0.04) 100%)",
    border: "rgba(108,99,255,0.25)",
    icon: <Work />,
    label: "Placement",
  },
  Result: {
    color: "#00BFA6",
    bg: "linear-gradient(135deg, rgba(0,191,166,0.12) 0%, rgba(0,191,166,0.04) 100%)",
    border: "rgba(0,191,166,0.25)",
    icon: <SchoolOutlined />,
    label: "Result",
  },
  Event: {
    color: "#FF6B6B",
    bg: "linear-gradient(135deg, rgba(255,107,107,0.12) 0%, rgba(255,107,107,0.04) 100%)",
    border: "rgba(255,107,107,0.25)",
    icon: <EmojiEventsOutlined />,
    label: "Event",
  },
};

function formatTimestamp(ts) {
  if (!ts) return "";
  const date = new Date(ts);
  const now = new Date();
  const diff = now - date;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function NotificationCard({ n, onMarkRead }) {
  const config = typeConfig[n.Type] || typeConfig.Event;
  const isUnread = !n.isRead;

  return (
    <Card
      id={`notification-card-${n.ID}`}
      sx={{
        mb: 2,
        background: isUnread ? config.bg : "rgba(255,255,255,0.03)",
        border: `1px solid ${isUnread ? config.border : "rgba(255,255,255,0.06)"}`,
        borderLeft: `4px solid ${config.color}`,
        borderRadius: "16px",
        backdropFilter: "blur(20px)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        opacity: isUnread ? 1 : 0.7,
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: `0 8px 32px ${config.color}15`,
          border: `1px solid ${config.border}`,
          borderLeft: `4px solid ${config.color}`,
          opacity: 1,
        },
      }}
    >
      <CardContent sx={{ p: "20px !important" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, flex: 1 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "12px",
                background: `linear-gradient(135deg, ${config.color}22, ${config.color}08)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: config.color,
                flexShrink: 0,
                border: `1px solid ${config.color}30`,
              }}
            >
              {config.icon}
            </Box>

            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                <Chip
                  label={config.label}
                  size="small"
                  sx={{
                    height: 24,
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    bgcolor: `${config.color}18`,
                    color: config.color,
                    border: `1px solid ${config.color}30`,
                    "& .MuiChip-label": { px: 1 },
                  }}
                />
                {isUnread && (
                  <FiberManualRecord
                    sx={{ fontSize: 8, color: "#6C63FF", animation: "pulse 2s infinite" }}
                  />
                )}
              </Box>

              <Typography
                variant="body1"
                sx={{
                  color: isUnread ? "#E8E6F0" : "#9E9AAF",
                  fontWeight: isUnread ? 500 : 400,
                  lineHeight: 1.5,
                  mt: 0.5,
                  fontSize: "0.95rem",
                }}
              >
                {n.Message}
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: "#6B6780",
                  mt: 1,
                  display: "block",
                  fontSize: "0.75rem",
                }}
              >
                {formatTimestamp(n.Timestamp)}
              </Typography>
            </Box>
          </Box>

          {isUnread && onMarkRead && (
            <Tooltip title="Mark as read" arrow>
              <IconButton
                onClick={() => onMarkRead(n.ID)}
                size="small"
                sx={{
                  color: "#6B6780",
                  "&:hover": { color: "#6C63FF", bgcolor: "rgba(108,99,255,0.1)" },
                }}
              >
                <MarkEmailReadOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
