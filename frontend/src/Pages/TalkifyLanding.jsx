import { Box, Button, CircularProgress } from "@mui/material";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import HomeLayout from "../Layout/HomeLayout";
import { getUserData } from "../Redux/Slices/authSlice";

const TalkifyLanding = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    const res = await dispatch(getUserData());
    setLoading(false);

    if (res.payload?.success ) {
      navigate("/chat");
      return;
    }
    if(res.payload === 'Unauthenticated, please login again' || res.payload === "Unauthorized, please login"){
      navigate("/login");
      return;
    }
  };

  

  return (
    <HomeLayout>
      <div
        className="min-h-screen flex items-center justify-center p-6 transition-colors duration-300"
        style={{
          background: 'linear-gradient(135deg,#FF80A4 0%, #AEE2FF 40%,#AEE2FF 50%, #FF80A4 100%)',
        }}
      >
        <div
          className="rounded-2xl shadow-2xl w-full max-w-6xl flex flex-col md:flex-row overflow-hidden mt-16 md:mt-0"
          style={{
            backgroundColor: "#ffffff",
          }}
        >
          {/* Left Side */}
          <div
            className="w-full md:w-1/2 p-10 flex flex-col justify-center items-center space-y-6"
            style={{ backgroundColor: "#f5f7fa" }}
          >
            {/* Logo */}
            <div className="relative p-1 bg-black rounded-xl overflow-hidden hover:scale-105 transition duration-300 ease-in-out">
              <div className="absolute -inset-[10px] rounded-[1rem] bg-gradient-to-r from-[#FF005C] via-[#FF47AE] to-[#47B5FF] blur-[10px] opacity-100 animate-spinGlow z-0"></div>
              <div className="relative z-10 p-4 bg-black rounded-xl">
                <div className="text-5xl font-extrabold tracking-wide">
                  <span className="text-[#FF005C]">Talk</span>
                  <span className="text-[#47B5FF]">ify</span>
                </div>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-center text-[#0f0f0f]">
              Welcome to Talkify
            </h2>

            <div className="flex gap-4 justify-center flex-wrap">
              <Button
                variant="contained"
                onClick={handleClick}
                disabled={loading}
                sx={{
                  backgroundColor: "#FF005C",
                  color: "#ffffff",
                  textTransform: "none",
                  px: 4,
                  py: 1.5,
                  fontWeight: "600",
                  fontSize: {
                    xs: "0.95rem",
                    sm: "1rem",
                    md: "1.2rem",
                  },
                  borderRadius: "0.75rem",
                  transition: "all 0.3s ease",
                  minWidth: '180px', // Fixed width to prevent wrapping
                  minHeight: {
                    xs: "42px",
                    sm: "48px",
                    md: "56px",
                  },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  whiteSpace: 'nowrap', // Prevent text wrapping
                  cursor: "pointer",
                  ":hover": {
                    backgroundColor: "#e60052",
                    boxShadow: "0 0 12px rgba(255, 0, 92, 0.5)",
                  },
                  "&.Mui-disabled": {
                    backgroundColor: "#FF005C",
                    color: "#ffffff",
                    opacity: 1,
                    pointerEvents: "none",
                  },
                }}
              >
                {loading ? (
                  <>
                    <CircularProgress size={20} thickness={4} sx={{ color: "#fff" }} />
                    <Box
                      component="span"
                      sx={{
                        ml: 1,
                        fontSize: {
                          xs: "0.95rem",
                          sm: "1rem",
                          md: "1.2rem",
                        },
                      }}
                    >
                      Loading...
                    </Box>
                  </>
                ) : (
                  "Get Started"
                )}
              </Button>

              <Link to={'/signup'}>
                <Button
                  variant="outlined"
                  sx={{
                    borderColor: "#47B5FF",
                    color: "#47B5FF",
                    textTransform: "none",
                    px: 4,
                    py: 1.5,
                    fontWeight: "600",
                    fontSize: {
                      xs: "0.90rem",
                      sm: "0.95rem",
                      md: "1.2rem",
                    },
                    borderRadius: "0.75rem",
                    transition: "all 0.3s ease",
                    minWidth: '180px',
                    minHeight: {
                      xs: "42px",
                      sm: "48px",
                      md: "56px",
                    },
                    ":hover": {
                      backgroundColor: "#47B5FF",
                      color: "#0f0f0f",
                      boxShadow: "0 0 12px rgba(71, 181, 255, 0.5)",
                    },
                  }}
                >
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>

          <div
            className="hidden md:block w-[2px] bg-gray-300"
            style={{
              background: "linear-gradient(to bottom, #FF80A4,#AEE2FF)",
            }}
          />

          {/* Right Side */}
          <div
            className="w-full md:w-1/2 p-4 sm:p-10 flex flex-col justify-center space-y-4"
            style={{
              backgroundColor: "#ffffff",
              color: "#2b2b2b",
            }}
          >
            <h1 className="text-3xl font-bold" style={{ color: "#FF005C" }}>
              Why Talkify?
            </h1>
            <p className="text-md leading-relaxed">
              Talkify is your modern messaging companion—designed for real-time,
              secure, and fun communication. Whether you're chatting with friends,
              collaborating in a group, or hopping on a video call, Talkify brings
              everything under one roof.
            </p>
            <svg width="0" height="0">
              <defs>
                <linearGradient id="talkifyGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FF005C" />
                  <stop offset="100%" stopColor="#47B5FF" />
                </linearGradient>
              </defs>
            </svg>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 8h10M7 12h4m-4 4h6M5 20l1.25-3.75A8 8 0 1120 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-6-2z"
                    stroke="url(#talkifyGradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Real-time Group & Personal Messaging
              </li>

              <li className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="url(#talkifyGradient)" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 8h8a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4a2 2 0 012-2z" />
                </svg>
                Crystal Clear Voice & Group Video Calls
              </li>

              <li className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="url(#talkifyGradient)" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h5m5 0h4a2 2 0 002-2V7a2 2 0 00-2-2h-4m-5 0H6a2 2 0 00-2 2v1" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8m-8 4h8M8 8h8" />
                </svg>
                Share Files, Photos & Documents Easily
              </li>

              <li className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="url(#talkifyGradient)" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-5-5.917V4a2 2 0 10-4 0v1.083A6.002 6.002 0 004 11v3.159c0 .538-.214 1.055-.595 1.436L2 17h5m8 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                Notifications, Online Status & Seen Tick
              </li>

              <li className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="url(#talkifyGradient)" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
                Minimal, Customizable & Aesthetic UI
              </li>
            </ul>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
};

export default TalkifyLanding;
