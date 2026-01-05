import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import {
  FaBars,
  FaEllipsisV,
  FaMoon,
  FaSearch,
  FaSignOutAlt,
  FaSun,
  FaTimes,
  FaVideo,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import LogoText from '../assets/logoText.png';
import Logo from '../assets/talkilogo.png';
import { logoutUser } from "../Redux/Slices/authSlice";
import NotificationIcon from './NotificationIcon';


const ChatNav = ({onOpenNotifications}) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const userData = useSelector((state) => state?.auth?.data);


  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const isVerySmall = useMediaQuery('(max-width:300px)');

  const [drawerOpen, setDrawerOpen] = useState(false);
  // const [darkMode, setDarkMode] = useState(false); // Theme toggle

  const toggleDrawer = (open) => () => setDrawerOpen(open);
  // const handleThemeToggle = () => setDarkMode(!darkMode);

  const handleLogout =async () => {
    const res = await dispatch(logoutUser());
    if(res.payload?.success){
      navigate("/login");
    }
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          bgcolor: "white",
          color: "#211951",
          boxShadow: "0px 1px 4px rgba(0,0,0,0.1)",
          borderBottom: "1px solid #ddd",
          zIndex: 1100,
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* Left Section - Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
            <Avatar src={Logo} sx={{ width: "auto", height: 38 }} />
            <Box
              component="img"
              src={LogoText}
              alt="Talkify Logo"
              sx={{ height: 28, objectFit: "contain" }}
            />
          </Box>

          {/* Right Section */}
          {!isMobile ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: { sm: 2, md: 4 } }}>
              {/* Mode Toggle */}
              <Tooltip title="Notification">
                {/* <IconButton color="inherit"
                 onClick={handleThemeToggle}
                 > */}
                  {/* {darkMode ? <FaSun size={22} color="#FF005C"/> : <FaMoon size={22} color="#FF005C" />} */}
                  {/* <NotificationsActiveOutlinedIcon sx={{color: "#FF005C"}}/> */}
                  <NotificationIcon onClick={onOpenNotifications}/>
                {/* </IconButton> */}
              </Tooltip>

                {/* Username  and profile picture*/}
                <Box sx={{ display: "flex", alignItems: "center", gap: { sm: 1.5, md: 2 } }}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      color: "#211951",
                      display: { xs: "none", sm: "block" },
                    }}
                  >
                    {`${userData.name}`}
                  </Typography>

                  {/* Profile Picture */}
                  <Tooltip title={userData.name} arrow>
                    <Link to={"/profile"} >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 52,
                          height: 52,
                          borderRadius: "50%",
                          border: "2px solid #FF005C",
                          padding: "3px",
                          boxSizing: "border-box",
                          cursor: "pointer",
                          overflow: "hidden",
                          boxShadow: "0 0 8px rgba(0, 0, 0, 0.1)",
                          transition: "transform 0.3s ease, box-shadow 0.3s ease",

                          "&:hover": {
                            transform: "scale(1.05)",
                            boxShadow: "0 0 12px rgba(71, 181, 255, 0.6)",
                          },

                          // Responsive size for smaller screens
                          [theme => theme.breakpoints.down("sm")]: {
                            width: 44,
                            height: 44,
                          },
                        }}
                      >
                        {/* White inner circle for gap */}
                        <Box
                          sx={{
                            width: 50,
                            height: 50,
                            borderRadius: "50%",
                            backgroundColor: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",

                            [theme => theme.breakpoints.down("sm")]: {
                              width: 38,
                              height: 38,
                            },
                          }}
                        >
                          <Avatar
                            alt={userData.name}
                            src={userData.avatar.secure_url}
                            sx={{
                              width: 43,
                              height: 43,
                              borderRadius: "50%",

                              [theme => theme.breakpoints.down("sm")]: {
                                width: 34,
                                height: 34,
                              },
                            }}
                          />
                        </Box>
                      </Box>

                    </Link>
                  </Tooltip>
                </Box>

                {/* Logout */}
                <Tooltip title="Logout">
                  <IconButton color="inherit" onClick={handleLogout}>
                    <FaSignOutAlt fontSize={20} color="#47B5FF"/>
                  </IconButton>
                </Tooltip>
            </Box>
          ) : (
            <Tooltip title="Menu">
              <IconButton color="inherit" onClick={toggleDrawer(true)}>
                <FaBars size={24} />
              </IconButton>
            </Tooltip>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer for Mobile */}
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: isVerySmall ? 230 : 260 }} role="presentation">
          {/* Drawer Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: 2,
              py: 1.5,
              bgcolor: "#f0f0f0",
            }}
          >
            <Typography>
              <div className="text-xl font-extrabold tracking-wide">
                <span style={{ color: "#FF005C" }}>Talk</span>
                <span style={{ color: "#47B5FF" }}>ify</span>
              </div>
            </Typography>
            <IconButton onClick={toggleDrawer(false)} color="inherit">
              <FaTimes size={18} color="#FF005C"/>
            </IconButton>
          </Box>

          <Divider />

          {/* Drawer Options */}
          <List>
            <ListItem 
              // onClick={handleThemeToggle}
              >
              <ListItemIcon>
                <Box sx={{ fontSize: 22 }}>
                  {/* {darkMode ? <FaSun /> : <FaMoon />} */}
                  <NotificationIcon onClick={onOpenNotifications}/>
                </Box>
              </ListItemIcon>
              <ListItemText primary="Notification" />
            </ListItem>

            <ListItem button onClick={handleLogout}>
              <ListItemIcon >
                <Box sx={{fontSize: 22}}>
                  <FaSignOutAlt />
                </Box>
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <Link to={"/profile"} >
                  <Box
                    sx={{
                      border: "2px solid #FF005C",
                      color: "#ffffff",
                      borderRadius: "50%",
                      width: 60,
                      height: 60,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      mr: "10px"
                    }}
                  >
                    <Avatar
                      alt={`${userData.name}`}
                      src={`${userData.avatar.secure_url}`}
                      sx={{ width: 50, height: 50}}
                    />
                  </Box>
                </Link>
              </ListItemIcon>
              <ListItemText primary={`${userData.name}`} />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default ChatNav;
