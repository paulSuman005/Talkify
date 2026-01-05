import PersonSharpIcon from '@mui/icons-material/PersonSharp';
import { Avatar, Box, Button, Typography } from "@mui/material";

import { timeAgo } from "../utils/helperFun";

export default function FriendRequestItem({ notifyReq }) {

    const onConfirm = () => alert(`✅ Confirmed ${notifyReq.sender?.name}`)
    const onIgnore = () => alert(`❌ Ignored ${notifyReq.sender?.name}`)

    console.log('time in format in friend request : ', timeAgo(notifyReq.createdAt));

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 1,
                border: "1px solid #eee",
                mb: 1,
                borderRadius: 2.5,
                position: "relative",
            }}
        >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar
                    alt={`${notifyReq?.sender?.name}'s profile pic`}
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(notifyReq?.sender?.name)}&background=random`}
                    sx={{ width: 52, height: 52 }}
                />
                <Box sx={{
                    position: 'absolute', bottom: 15, left: 40, zIndex: 10, bgcolor: '#FF005C', height: 25, width: 25,
                    display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '50%'
                }}
                >
                    <PersonSharpIcon sx={{
                        height: 18,
                        color: '#FFFAFA'
                    }} />
                </Box>
                <Box>
                    <Typography variant="subtitle1" fontWeight="medium" sx={{ mb: 0.5 }}>
                        {notifyReq?.sender?.name}
                    </Typography>
                    <Box
                        sx={{
                            position: 'absolute',
                            top: '-5px',
                            right: '10px'
                        }}
                    >
                        <Typography variant="caption" sx={{ color: "#777" }}>
                            {`${timeAgo(notifyReq.createdAt)}`}
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
                        <Button
                            variant="contained"
                            size="medium"
                            sx={{
                                bgcolor: "#47B5FF",
                                "&:hover": {
                                    bgcolor: "#1363DF",
                                    boxShadow: "0 0 12px rgba(71, 181, 255, 0.5)",
                                },
                                borderRadius: "8px",
                                textTransform: "none",
                            }}
                            onClick={onConfirm}
                        >
                            Confirm
                        </Button>
                        <Button
                            variant="outlined"
                            size="medium"
                            // sx={{
                            //     borderColor: "#ccc",
                            //     textTransform: "none",
                            //     borderRadius: "8px",
                            //     color: "#333",
                            // }}
                            sx={{
                                border: "1px solid #FF005C",
                                ":hover": {
                                    backgroundColor: "#FF005C",
                                    boxShadow: "0 0 12px rgba(255, 0, 92, 0.5)",
                                    color: '#FFFAFA'
                                },
                                borderRadius: "8px",
                                textTransform: "none",
                                color: '#FF005C'
                            }}
                            onClick={onIgnore}
                        >
                            Ignore
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
