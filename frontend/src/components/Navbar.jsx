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
import React, { useState } from "react";
import {
  FaBars,
  FaMoon,
  FaSignOutAlt,
  FaSun,
  FaTimes,
} from "react-icons/fa";

import LogoText from "../assets/logoText.png";
import Logo from "../assets/talkilogo.png";

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isVerySmall = useMediaQuery("(max-width:300px)");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDrawer = (open) => () => setDrawerOpen(open);
  const handleThemeToggle = () => setDarkMode(!darkMode);

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  return (
    <>
      <AppBar
        position="relative"
        sx={{
          background: "#000000",
          boxShadow: "none",
          py: 1,
          top: 0,
          zIndex: 1000,
        }}
      >
        <Box className="w-full  max-w-[76rem] shadow-md my-2 sm:my-0 mx-auto">
          <Toolbar sx={{ justifyContent: "space-between" }}>
            {/* Left - Logo */}
            <Box display="flex" alignItems="center" gap={1} sx={{ maxWidth: "130px" }}>
              <img
                src={Logo}
                alt="Talkify Logo"
                className="h-9 sm:h-10 md:h-11 object-contain"
              />
              <img
                src={LogoText}
                alt="Talkify"
                className="h-6 sm:h-7 md:h-8 object-contain"
              />
              </Box>

            {/* Right - Menu */}
            {!isMobile ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: { sm: 2, md: 3 } }}>
                <Tooltip title="Toggle Theme">
                  <IconButton
                    sx={{ color: "#47B5FF" }}
                    onClick={handleThemeToggle}
                  >
                    {darkMode ? <FaSun size={24} /> : <FaMoon size={24} />}
                  </IconButton>
                </Tooltip>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      color: "#ffffff",
                      display: { xs: "none", sm: "block" },
                      fontSize: { md: "1.4rem", xs:"1.2rem"}
                    }}
                  >
                    Suman
                  </Typography>
                  <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-tr from-[#5eaafb] to-[#FF005C] p-[3px]">
                    <div className="bg-black rounded-full w-full h-full flex items-center justify-center hover:scale-125 transition-all ease-in-out">
                      <Avatar
                        alt="Suman"
                        src="https://i.pravatar.cc/300"
                        sx={{ width: 42, height: 42 }}
                      />
                    </div>
                  </div>
                </Box>

                <Tooltip title="Logout">
                  <IconButton sx={{ color: "#FF005C" }} onClick={handleLogout}>
                    <FaSignOutAlt fontSize={22} />
                  </IconButton>
                </Tooltip>
              </Box>
            ) : (
              <Tooltip title="Menu">
                <IconButton sx={{ color: "#ffffff" }} onClick={toggleDrawer(true)}>
                  <FaBars size={20} />
                </IconButton>
              </Tooltip>
            )}
          </Toolbar>
        </Box>
        
      </AppBar>

      {/* Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          sx={{
            width: isVerySmall ? 230 : 260,
            backgroundColor: "#000000",
            height: "100%",
            color: "#ffffff",
          }}
          role="presentation"
        >
          {/* Drawer Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: 2,
              py: 1.5,
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              <span style={{ color: "#FF005C" }}>Talk</span>
              <span style={{ color: "#47B5FF" }}>ify</span>
            </Typography>
            <IconButton onClick={toggleDrawer(false)} sx={{ color: "#ffffff" }}>
              <FaTimes size={18} />
            </IconButton>
          </Box>

          <Divider sx={{ bgcolor: "#ffffff20" }} />

          {/* Drawer List */}
          <List>
            <ListItem button onClick={handleThemeToggle}>
              <ListItemIcon sx={{ color: "#47B5FF" }}>
                {darkMode ? <FaSun /> : <FaMoon />}
              </ListItemIcon>
              <ListItemText primary="Toggle Theme" />
            </ListItem>

            <ListItem button onClick={handleLogout}>
              <ListItemIcon sx={{ color: "#FF005C" }}>
                <FaSignOutAlt />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <Avatar
                  alt="Suman"
                  src="https://i.pravatar.cc/300"
                  sx={{ width: 32, height: 32 }}
                />
              </ListItemIcon>
              <ListItemText primary="Suman" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
