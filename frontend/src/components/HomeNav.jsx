import CloseIcon from "@mui/icons-material/Close";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React, { useState } from "react";
import { Link } from "react-router-dom";

import LogoText from "../assets/logoText.png";
import Logo from "../assets/talkilogo.png";
import { navItems} from '../utils/statData'


const HomeNav = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 900px)");

  const toggleDrawer = () => {
    setDrawerOpen((prev) => !prev);
  };

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          background: "#000000",
          boxShadow: "none",
          py: 1,
          top: 0,
          zIndex: 1000,
        }}
      >
        {/* Main wrapper with Tailwind */}
        <Box className="w-full  max-w-[76rem] shadow-md my-2 sm:my-0 mx-auto">
          <Toolbar sx={{ justifyContent: "space-between" }}>
            {/* Logo */}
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

            {/* Desktop Menu */}
            {!isMobile && (
              <Box display="flex" alignItems="center" gap={3}>
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={`${item.path}`}
                      className="relative group text-white no-underline font-semibold transition-all duration-300 ease-in-out transform hover:scale-110 hover:text-[#FF005C]"
                    >
                      {item.title}
                      <span
                        className="absolute bottom-[-5px] left-1/2 transform -translate-x-1/2 w-0 h-[0.18rem] bg-gradient-to-r from-pink-600 via-purple-500 to-indigo-600 group-hover:w-full transition-all duration-300"
                      ></span>
                    </Link>
                  ))}
                <Box >
                  <Link to={"/login"} style={{textDecoration: "none"}}>
                    <Button
                      variant="outlined"
                      sx={{
                        ml: {
                          lg: "2rem",
                          md: "1.3rem"
                        },
                        textTransform: "none",
                        color: "#ffffff",
                        borderColor: "#47B5FF",
                        fontWeight: 600,
                        fontSize: {
                          xs: "0.75rem",
                          sm: "0.85rem",
                          md: "1rem",
                        },
                        borderRadius: "8px",
                        paddingX: {
                          xs: "0.8rem",
                          sm: "1.2rem",
                          md: "1.3rem",
                          lg: "1.5rem"
                        },
                        paddingY: {
                          xs: "0.3rem",
                          sm: "0.4rem",
                          md: "0.5rem",
                        },
                        "&:hover": {
                          background: "linear-gradient(to right, #FF005C, #47B5FF)",
                          color: "#ffffff",
                          borderColor: "transparent",
                        },
                      }}
                    >
                      Login To Start
                    </Button>
                  </Link>
                  
                  <Link to={"/"}>
                    <Button
                    title="Go to Home"
                    sx={{
                      minWidth: "unset",
                      backgroundColor: "black",
                      width: {md:"30px", lg: "50px"},
                      border: "1px solid",
                      borderColor: "#FF005C",
                      fontWeight: "800",
                      paddingY: {
                        xs: "0.3rem",
                        sm: "0.4rem",
                        md: "0.5rem",
                      },
                      color: "#ffffff",
                      ml: 1,
                      "&:hover": {
                          background: "linear-gradient(to right, #FF005C, #47B5FF)",
                          color: "#ffffff",
                          borderColor: "transparent",
                          border: "none"
                      },
                    }}
                    >
                      <HomeOutlinedIcon />
                    </Button>  
                  </Link>
                </Box>
              </Box>
            )}

            {/* Mobile Menu Icon */}
            {isMobile && (
              <IconButton onClick={toggleDrawer} sx={{ color: "#fff" }}>
                <MenuIcon sx={{ fontSize: "2.5rem" }} />
              </IconButton>
            )}
          </Toolbar>
        </Box>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer}>
        <Box sx={{ width: 250, px: 2, pt: 3 }} role="presentation">
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography
              variant="h6"
              fontWeight="bold"
            >
              <Box
                component="span"
                sx={{
                  color: "#FF005C",
                }}
              >
                Talk
              </Box>
              <Box
                component="span"
                sx={{
                  color: "#47B5FF", 
                }}
              >
                ify
              </Box>
            </Typography>

            <IconButton onClick={toggleDrawer}>
              <CloseIcon />
            </IconButton>
          </Box>

          <List>
            {navItems.map((text) => (
              <Link to={`${text.path}`} key={text.path}>
                <ListItem
                  button
                  onClick={toggleDrawer} // Close drawer on click
                >
                  <ListItemText primary={text.title} />
                </ListItem>
              </Link>
              
            ))}
            <ListItem button component={Link} to={"/login"}>
              <ListItemText primary="Login To Start" />
            </ListItem>
          
            <ListItem button component={Link} to={"/"}>
              <ListItemText primary="Go to Home" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default HomeNav;