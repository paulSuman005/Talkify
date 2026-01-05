import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import { Box, IconButton, Tooltip } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";

export default function NotificationIcon({ onClick }) {
  const notificationCount = 5;

  return (
    <Tooltip title="Notification">
      <Box sx={{ position: "relative", display: "inline-flex" }}>
        <IconButton color="inherit" onClick={onClick}>
          <NotificationsActiveOutlinedIcon
            sx={{ color: "#FF005C", fontSize: 28 }}
          />
        </IconButton>

        <AnimatePresence>
          {notificationCount > 0 && (
            <motion.div
              key={notificationCount}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 12 }}
              style={{
                position: "absolute",
                top: 2,
                right: 0,
                backgroundColor: "#47B5FF",
                color: "white",
                borderRadius: "50%",
                width: 18,
                height: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.7rem",
                fontWeight: "bold",
              }}
            >
              {notificationCount}
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </Tooltip>
  );
}
