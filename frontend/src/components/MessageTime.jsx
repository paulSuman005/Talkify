import DoneIcon from "@mui/icons-material/Done";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useSelector } from "react-redux";

export default function MessageTime({ isOwn, message, showTextSpinner }) {
  const { createdAt, deliveredTo = [], seenBy = [] } = message;
  const friendId = useSelector((state) => state.chat.selectedFriend?._id);

  let TickIcon = null;
  let tickColor = "#cccccc";

  const seen = seenBy.includes(friendId);
  const delivered = deliveredTo.includes(friendId);

  if (seen) {
    TickIcon = DoneAllIcon;
    tickColor = "#15F5BA"; 
  } else if (delivered) {
    TickIcon = DoneAllIcon;
    tickColor = "#cccccc";
  } else {
    TickIcon = DoneIcon;
    tickColor = "#cccccc";
  }

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 0.5,
        mt: 0.5,
      }}
    >
      <Typography
        variant="caption"
        sx={{
          textAlign: "right",
          opacity: 0.6,
          fontSize: { xs: "0.7rem", sm: "0.75rem" },
        }}
      >
        {new Date(createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </Typography>

      {!showTextSpinner && isOwn && TickIcon && (
        <TickIcon sx={{ fontSize: "1rem", color: tickColor }} />
      )}

      {showTextSpinner && (
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <CircularProgress size="0.9rem" thickness={5} sx={{ color: "#15F5BA" }} />
          </Box>
        )}
    </Box>
  );
}
