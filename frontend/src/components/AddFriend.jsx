import {
  Avatar,
  Box,
  Button,
  InputBase,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaSearch } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';

import useDebounce from '../hooks/useDebounce';
import useSearchFriend from '../hooks/useSearchFriend';
import { addFriend } from '../Redux/Slices/contactSlice';

const SearchInput = styled(InputBase)(() => ({
  backgroundColor: '#fff',
  borderRadius: 20,
  padding: '4px 12px',
  flex: 1,
  fontSize: 14,
  border: 'none',
  outline: 'none',
}));

const AddFriend = ({ onAddFriend }) => {
  const dispatch = useDispatch();
  const contacts = useSelector((state) => state.contacts);

  const [searchQuery, setSearchQuery] = useState('');

  const debouncedSearch = useDebounce((e) => {
    setSearchQuery(e.target.value);
  }, 1000);

  const friendList = useSearchFriend({ query: searchQuery });

  const handleAddFriend = async (id) => {
    if (!id) {
      toast.error("id is needed for adding friend");
      return;
    }
    const data = { id: id };
    const res = await dispatch(addFriend(data));
    console.log('addFriend : ', res);

    if (res.payload?.success) {
      setSearchQuery("");
      onAddFriend(false);
    }
  };

  const isAlreadyFriend = (id) => {
    return contacts.contacts.some(contact => contact._id === id);
  };


  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#F0F3FF',
      }}
    >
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
          Add Friend
        </Typography>
        <Button
          variant="outlined"
          onClick={() => onAddFriend(false)}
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
            boxShadow: '0 2px 5px rgba(255, 0, 92, 0.1)',
            '&:hover': {
              backgroundColor: '#FF005C',
              color: '#ffffff',
              borderColor: '#FF005C',
              boxShadow: '0 4px 10px rgba(255, 0, 92, 0.4)',
              transform: 'translateY(-1px)',
            },
            '&:active': {
              boxShadow: '0 2px 6px rgba(255, 0, 92, 0.3)',
              transform: 'scale(0.98)',
            },
          }}
        >
          Cancel
        </Button>
      </Box>

      {/* Search */}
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
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            flex: 1,
            transition: 'all 0.2s ease-in-out',
            '&:hover': {
              borderColor: '#47B5FF',
              boxShadow: '0 0 8px rgba(71, 181, 255, 0.5)',
            },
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
            placeholder="Enter username or email"
            name="searchQuery"
            onChange={debouncedSearch}
          />
        </Box>
      </Box>

      {/* Friend List */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          pl: 1,
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        }}
      >
        <List>
          {friendList.length > 0 &&
            friendList.map((user) => (
              <ListItem key={user._id} disablePadding>
                <ListItemButton>
                  <ListItemAvatar>
                    <Avatar src={user.avatar.secure_url} />
                  </ListItemAvatar>
                  <ListItemText primary={user.name} secondary={user.username} />
                  {isAlreadyFriend(user._id) ? (
                    <Box
                      sx={{
                        px: 2,
                        py: 0.5,
                        bgcolor: '#ccc',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        color: '#555',
                        fontWeight: 500,
                      }}
                    >
                      Added
                    </Box>
                  ) : (
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleAddFriend(user._id)}
                      sx={{
                        textTransform: 'none',
                        fontSize: '0.8rem',
                        bgcolor: '#47B5FF',
                        borderRadius: '20px',
                        px: 2,
                        py: 0.3,
                        '&:hover': {
                          bgcolor: '#369edc',
                        },
                      }}
                    >
                      Add
                    </Button>
                  )}
                </ListItemButton>
              </ListItem>
            ))}
        </List>
      </Box>
    </Box>
  );
};

export default AddFriend;
