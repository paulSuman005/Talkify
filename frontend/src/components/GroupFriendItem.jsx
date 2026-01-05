import CheckIcon from '@mui/icons-material/Check';
import { Avatar, Box, ListItem, ListItemButton, ListItemText, Typography } from "@mui/material";

function GroupFriendItem({ friend, isSelected, onToggleSelect }) {
    return (
        <ListItem disablePadding>
            <ListItemButton
                onClick={() => onToggleSelect(friend)}
                selected={isSelected}
                sx={{
                    alignItems: "flex-start",
                    py: 1.2,
                    borderRadius: "10px",
                    transition: "0.2s",
                    "&.Mui-selected": {
                        backgroundColor: "rgba(71, 181, 255, 0.12)",
                    },
                    "&:hover": {
                        backgroundColor: "rgba(71, 181, 255, 0.08)",
                    },
                }}
            >
                {/* Avatar */}
                <Box sx={{ mr: 1 }}>
                    <Avatar
                        src={friend.avatar?.secure_url}
                        alt={friend.name}
                        sx={{ border: "2px solid #FF005C" }}
                    />
                </Box>

                {/* Friend Details */}
                <ListItemText
                    primary={
                        <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                            {friend.name}
                        </Typography>
                    }
                    secondary={
                        <Typography variant="caption" color="text.secondary">
                            {friend.username}
                        </Typography>
                    }
                />

                {isSelected ? (
                    <Box
                        sx={{
                            width: 20,
                            height: 20,
                            padding: 1.2,
                            borderRadius: "50%",
                            bgcolor: "#47B5FF",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 8,
                            fontWeight: "bold"
                        }}
                    >
                        <CheckIcon sx={{ fontSize: 18 }} />
                    </Box>
                ) : (
                    <Box
                        sx={{
                            width: 20,
                            height: 20,
                            borderRadius: "50%",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            fontWeight: "bold",
                            border: "1px solid #47B5FF"
                        }}
                    />
                )}
            </ListItemButton>
        </ListItem>
    );
}

export default GroupFriendItem;
