import {
  Box, IconButton, InputBase, List, Skeleton, Tooltip, Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useMemo,useState } from 'react';
import { FaSearch, FaUserPlus, FaUsers } from 'react-icons/fa';
import { shallowEqual,useSelector } from 'react-redux';

import AddFriend from './AddFriend';
import FriendItem from './FriendItem';
import GroupComponent from './GroupComponent';

const SearchInput = styled(InputBase)(() => ({
  backgroundColor: '#fff',
  borderRadius: 20,
  padding: '4px 12px',
  flex: 1,
  fontSize: 14,
  border: 'none',
  outline: 'none',
}));

export default function Sidebar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);

  const friends = useSelector((state) => state.contacts?.contacts, shallowEqual);
  const loading = useSelector((state) => state.contacts.loading);

  const filteredFriends = useMemo(() => {
    if (!friends) return [];
    return friends.filter((friend) =>
      friend.name.toLowerCase().startsWith(searchQuery.toLowerCase())
    );
  }, [searchQuery, friends]);


  return (
    <>
      { showCreateGroup ? ( <GroupComponent onCreateGroup={setShowCreateGroup} />) :
      
      showAddFriend ? (
        <AddFriend onAddFriend={setShowAddFriend} />
      ) : (
        <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#F0F3FF' }}>
          {/* Header */}
          <Box sx={{ p: 2, borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" color="#211951">Chats</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title="Add Friend">
                <IconButton sx={{ bgcolor: '#47B5FF', color: 'white', '&:hover': { bgcolor: '#369edc' }, p: 1 }} onClick={() => setShowAddFriend(true)}>
                  <FaUserPlus size={14} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Create Group" onClick={() => setShowCreateGroup(true)}>
                <IconButton sx={{ bgcolor: '#FF005C', color: 'white', '&:hover': { bgcolor: '#e40052' }, p: 1 }}>
                  <FaUsers size={14} />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* Search */}
          <Box sx={{ p: 1, display: 'flex', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: '#fff', borderRadius: '30px', px: 2, py: 0.8, border: '1px solid #ddd',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', flex: 1,
                  '&:hover': { borderColor: '#47B5FF', boxShadow: '0 0 8px rgba(71, 181, 255, 0.5)' } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#FF005C', borderRadius: '50%', width: 30, height: 30 }}>
                <FaSearch size={18} color="#ffffff" />
              </Box>
              <SearchInput placeholder={'Search or start new chat'} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </Box>
          </Box>

          {/* Friend List */}
          <Box
            sx={{
              flex: 1,
              overflowY: 'auto',
              pl: 1,
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {loading ? (
              // Show 5 skeleton rows
              Array.from({ length: 5 }).map((_, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 2, py: 1.5 }}>
                  <Skeleton variant="circular" width={40} height={40} />
                  <Skeleton variant="text" width="60%" height={20} />
                </Box>
              ))
            ) : filteredFriends.length > 0 ? (
              <List>
                {filteredFriends.map((friend) => (
                  <FriendItem key={friend._id} friend={friend} />
                ))}
              </List>
            ) : (
              <p className="text-center mt-[2rem]">No Friends</p>
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
