import { Avatar, Box, Button, IconButton, TextField, Typography } from "@mui/material";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useState } from "react";
import { FaCamera } from "react-icons/fa";
import { useDispatch } from "react-redux";

import { createGroup } from "../Redux/Slices/contactSlice";

export default function GroupInfoPage({ onBack, selectedFriends, selectedFriedData }) {
    const dispatch = useDispatch();

    const theme = useTheme();
    const isTablet = useMediaQuery(theme.breakpoints.between(700, 900));

    const [groupName, setGroupName] = useState("");
    const [bio, setBio] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [imageData, setImageData] = useState(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        setImageData(file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        const groupData = new FormData();
        groupData.append('groupName', groupName);
        if (bio.trim.length > 0) groupData.append('bio', bio);
        groupData.append('avatar', imageData);
        groupData.append('members', JSON.stringify(selectedFriends));

        const res = await dispatch(createGroup(groupData));
        console.log("response of create group : ", res);
    }

    return (

        <Box className="w-full h-screen bg-[#F0F3FF] flex flex-col items-center" sx={{ p: isTablet ? 2 : 4 }}>
            {/* Header */}
            <Box className="w-full flex items-center justify-between mb-6">
                <Typography
                    variant="h6"
                    className="text-[#211951] font-semibold"
                    sx={{
                        fontSize: isTablet ? '1.1rem' : '1.25rem'
                    }}
                >
                    Group Info
                </Typography>
                <Button
                    variant="outlined"
                    onClick={() => onBack(false)}
                    sx={{
                        borderColor: "#FF005C",
                        color: "#FF005C",
                        textTransform: "none",
                        px: isTablet ? 1.5 : 2,
                        py: isTablet ? 0.7 : 0.9,
                        fontWeight: 600,
                        fontSize: isTablet ? "0.8rem" : "0.9rem",
                        borderRadius: "6px",
                        transition: "all 0.25s ease-in-out",
                        "&:hover": {
                            backgroundColor: "#FF005C",
                            color: "white",
                            borderColor: "#FF005C",
                        },
                    }}
                >
                    Back
                </Button>
            </Box>

            {/* Group DP */}
            <Box className="relative mb-6">
                <Avatar
                    src={imagePreview || ""}
                    sx={{
                        width: isTablet ? 80 : 90,
                        height: isTablet ? 80 : 90,
                        border: "3px solid #47B5FF"
                    }}
                />
                <IconButton
                    component="label"
                    sx={{
                        position: "absolute",
                        bottom: 0,
                        right: 0,
                        bgcolor: "#47B5FF",
                        color: "white",
                        width: isTablet ? 30 : 35,
                        height: isTablet ? 30 : 35,
                        border: "2px solid white",
                        "&:hover": { bgcolor: "#3EA3E6" },
                    }}
                >
                    <FaCamera size={isTablet ? 16 : 18} />
                    <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                </IconButton>
            </Box>

            {/* Input Fields */}
            <Box className="w-full flex flex-col gap-6 mb-3">
                <TextField
                    label="Group Name"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    fullWidth
                    variant="outlined"
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            borderRadius: "12px",
                            backgroundColor: "white",
                        },
                    }}
                />

                <TextField
                    label="Bio (optional)"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    fullWidth
                    multiline
                    rows={2}
                    variant="outlined"
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            borderRadius: "12px",
                            backgroundColor: "white",
                        },
                    }}
                />
            </Box>

            {selectedFriedData.length > 0 && (
                <Box
                    sx={{
                        px: isTablet ? 1 : 2,
                        py: 0.5,
                        borderBottom: '1px solid #F0F3FF',
                        backgroundColor: '#F0F3FF',
                        width: '100%',
                    }}
                >
                    <Typography
                        variant="caption"
                        sx={{
                            mt: 1,
                            fontSize: {
                                xs: "15px",
                                md: "18px",
                            },
                            fontWeight: 500,
                            textAlign: 'center',
                            maxWidth: isTablet ? '55px' : '60px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        Selected Friends : {selectedFriedData.length}
                    </Typography>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: isTablet ? 0.8 : 1,
                            overflowX: 'auto',
                            width: '100%',
                            scrollbarWidth: 'none',
                            '&::-webkit-scrollbar': {
                                display: 'none',
                            },
                            msOverflowStyle: 'none',
                        }}
                    >
                        {selectedFriedData.map((friend) => (
                            <Box
                                key={friend._id}
                                sx={{
                                    mt: isTablet ? 1.5 : 2,
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    minWidth: isTablet ? '55px' : '60px',
                                    flexShrink: 0,
                                }}
                            >
                                <Box sx={{ position: 'relative' }}>
                                    <Avatar
                                        src={friend.avatar?.secure_url}
                                        alt={friend.name}
                                        sx={{
                                            width: isTablet ? 45 : 50,
                                            height: isTablet ? 45 : 50,
                                            border: '2px solid #FF005C',
                                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                        }}
                                    />
                                </Box>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        mt: 0.5,
                                        fontSize: isTablet ? '9px' : '10px',
                                        fontWeight: 500,
                                        textAlign: 'center',
                                        maxWidth: isTablet ? '55px' : '60px',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    {friend.name.split(' ')[0]}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </Box>
            )}

            {/* Create Button */}
            <Button
                disabled={!groupName.trim()}
                onClick={handleSend}
                sx={{
                    mt: 2,
                    width: "100%",
                    bgcolor: "#FF005C",
                    color: "white",
                    py: isTablet ? 1 : 1.2,
                    fontSize: isTablet ? "0.9rem" : "1rem",
                    borderRadius: "10px",
                    fontWeight: 600,
                    transition: "all 0.25s ease-in-out",
                    "&:hover": {
                        bgcolor: "#CC004A",
                        boxShadow: "0 4px 10px rgba(255,0,92,0.35)",
                    },
                    "&:disabled": {
                        bgcolor: "#ff8fb3",
                        cursor: "not-allowed",
                    },
                }}
            >
                Create Group
            </Button>
        </Box>
    );
}
