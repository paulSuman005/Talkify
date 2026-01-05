import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
    Avatar,
    Box,
    Button,
    IconButton,
    InputBase,
    List,
    Skeleton,
    Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useSelector } from 'react-redux';

import GroupFriendItem from './GroupFriendItem';

const SearchInput = styled(InputBase)(() => ({
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: '4px 12px',
    flex: 1,
    fontSize: 14,
    border: 'none',
    outline: 'none',
}));

const CreateGroup = ({ onCreateGroup, onForward, selectedFriends, setSelectedFriends, setSelectedFriendData }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const friends = useSelector((state) => state.contacts?.contacts);
    const loading = useSelector((state) => state.contacts.loading);


    const toggleFriend = (friend) => {
        setSelectedFriends((prev) =>
            prev.includes(friend._id)
                ? prev.filter((f) => f !== friend._id)
                : [...prev, friend._id]
        );
    };

    const removeSelectedFriend = (friendId) => {
        setSelectedFriends((prev) => prev.filter((f) => f !== friendId));
    };

    const handleForward = () => {
        if(selectedFriends.length > 0){
            onForward(true)
            setSelectedFriendData(selectedFriendsData);
        }
        else{
            toast.error("Please select atleast one friend to create a group!",{duration: 2000});
        }
    }

    const filteredFriends = useMemo(() => {
        if (!friends) return [];
        return friends.filter((friend) =>
            friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            friend.username.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery, friends]);

    // Get selected friends data for displaying avatars
    const selectedFriendsData = useMemo(() => {
        if (!friends || selectedFriends.length === 0) return [];
        return friends.filter(friend => selectedFriends.includes(friend._id));
    }, [friends, selectedFriends]);

    console.log("selected friends : ", selectedFriends)

    return (
        <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#F0F3FF' }}>

            {/* Header */}
            <Box
                sx={{
                    p: 1.5,
                    borderBottom: '1px solid #ccc',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Typography variant="h6" color="#211951">
                    Create Group
                </Typography>
                <Button
                    variant="outlined"
                    onClick={() => onCreateGroup(false)}
                    sx={{
                        borderColor: '#FF005C',
                        color: '#FF005C',
                        textTransform: 'none',
                        px: 2,
                        py: 0.9,
                        fontWeight: 600,
                        fontSize: '0.89rem',
                        borderRadius: '6px',
                        transition: 'all 0.25s ease-in-out',
                        '&:hover': {
                            backgroundColor: '#FF005C',
                            color: '#ffffff',
                            borderColor: '#FF005C',
                        },
                    }}
                >
                    Cancel
                </Button>
            </Box>

            {/* Search Bar */}
            <Box sx={{ p: 1, display: 'flex', alignItems: 'center' }}>
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        bgcolor: '#fff',
                        borderRadius: '30px',
                        px: 2,
                        py: 0.8,
                        border: '1px solid #ddd',
                        flex: 1,
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            bgcolor: '#FF005C',
                            borderRadius: '50%',
                            width: 30,
                            height: 30,
                        }}
                    >
                        <FaSearch size={18} color="#ffffff" />
                    </Box>
                    <SearchInput
                        placeholder="Search Friend using name or username"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </Box>
            </Box>

            {selectedFriendsData.length > 0 && (
                <Box
                    sx={{
                        px: 2,
                        py: 0.5,
                        borderBottom: '1px solid #F0F3FF',
                        backgroundColor: '#F0F3FF',
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            overflowX: 'auto',
                            scrollbarWidth: 'none',
                            '&::-webkit-scrollbar': {
                                display: 'none',
                            },
                            msOverflowStyle: 'none',
                        }}
                    >
                        {selectedFriendsData.map((friend) => (
                            <Box
                                key={friend._id}
                                sx={{
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    minWidth: '60px',
                                    flexShrink: 0,
                                }}
                            >
                                <Box sx={{ position: 'relative' }}>
                                    <Avatar
                                        src={friend.avatar?.secure_url}
                                        alt={friend.name}
                                        sx={{
                                            width: 50,
                                            height: 50,
                                            border: '2px solid #FF005C',
                                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                        }}
                                    />
                                    <IconButton
                                        onClick={() => removeSelectedFriend(friend._id)}
                                        sx={{
                                            position: 'absolute',
                                            bottom: -5,
                                            right: -5,
                                            backgroundColor: '#47B5FF',
                                            color: 'white',
                                            width: 20,
                                            height: 20,
                                            border: '2px solid white',
                                            '&:hover': {
                                                backgroundColor: '#3EA3E6',
                                            },
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            p: 0.5,
                                        }}
                                    >
                                        <FaTimes size={12} />
                                    </IconButton>
                                </Box>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        mt: 0.5,
                                        fontSize: '10px',
                                        fontWeight: 500,
                                        textAlign: 'center',
                                        maxWidth: '60px',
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

            {/* Friend List */}
            <Box
                sx={{
                    flex: 1,
                    overflowY: 'auto',
                    px: 1,
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': { display: 'none' },
                }}
            >
                {loading ? (
                    // Skeleton Loader
                    Array.from({ length: 5 }).map((_, index) => (
                        <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 2, py: 1.5 }}>
                            <Skeleton variant="circular" width={40} height={40} />
                            <Skeleton variant="text" width="60%" height={20} />
                        </Box>
                    ))
                ) : filteredFriends.length > 0 ? (
                    <List>
                        {filteredFriends.map((friend) => (
                            <GroupFriendItem
                                key={friend._id}
                                friend={friend}
                                isSelected={selectedFriends.includes(friend._id)}
                                onToggleSelect={toggleFriend}
                            />
                        ))}
                    </List>
                ) : (
                    <Typography textAlign="center" mt={3} color="text.secondary">
                        No Friends Found
                    </Typography>
                )}
            </Box>

            <Button
                sx={{
                    position: 'sticky',
                    bottom: 70,
                    left: '80%',
                    width: 60,
                    height: 40,
                    borderRadius: "10px",
                    bgcolor: "#FF005C",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 3px 6px rgba(0,0,0,0.25)",
                    zIndex: 1000,
                    transition: "all 0.25s ease-in-out",
                    "&:hover": {
                        bgcolor: "#CC004A",
                        boxShadow: "0 4px 10px rgba(255,0,92,0.35)",
                        filter: "brightness(1.1)",
                    },
                }}
                onClick={handleForward}
            >
                <ArrowForwardIcon sx={{ fontSize: 30 }} />
            </Button>
        </Box>
    );
};

export default CreateGroup;