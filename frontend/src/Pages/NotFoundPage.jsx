import React from "react";
import { useNavigate } from "react-router-dom";
import talkifyIcon from "../assets/talkilogo.png"; // Update this path based on your file structure
import { Button } from "@mui/material";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-gradient-to-tr from-[#100f0f] via-[#353536] to-[#141011] animate-bgPulse px-4">
      
      {/* Floating Talkify Icon */}
      <img
        src={talkifyIcon}
        alt="Talkify Icon"
        className="absolute top-8 sm:top-10 md:top-12 w-16 sm:w-20 md:w-24 animate-chatBubblePop"
    />


      {/* Glowing Animated Circles */}
      <div className="absolute w-[300px] sm:w-[400px] md:w-[500px] h-[150px] sm:h-[300px] md:h-[500px] bg-[#FF005C]/20 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
      <div className="absolute w-[250px] sm:w-[350px] md:w-[400px] h-[250px] sm:h-[350px] md:h-[400px] bg-[#47B5FF]/20 rounded-full blur-2xl bottom-10 right-10 animate-pulse delay-1000"></div>

      {/* Main Content */}
      <div className="z-10 text-center animate-float max-w-md sm:max-w-lg">
        <h1 className="text-[5rem] sm:text-[8rem] md:text-[9rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FF005C] to-[#47B5FF] drop-shadow-lg animate-glow404">
          404
        </h1>
        <p className="text-lg sm:text-lg md:text-xl text-white mt-2 mb-4 px-4">
          Uh oh! The chat you're looking for vanished into thin air.
        </p>
        <p className="text-lg sm:text-lg md:text-xl text-white mt-2 mb-6 px-4">
            This page is not found!
        </p>
        <Button
              variant="outlined"

              onClick={() => {
                navigate(-1);
              }}

              sx={{
                textTransform: "none",
                color: "#ffffff",
                borderColor: "#47B5FF",
                fontWeight: 600,
                fontSize: {
                  xs: "1rem",
                  sm: "1.15rem",
                  md: "1.3rem",
                },
                borderRadius: "8px",
                paddingX: {
                  xs: "1rem",
                  sm: "1.5rem",
                  md: "2rem",
                },
                paddingY: {
                  xs: "0.3rem",
                  sm: "0.4rem",
                  md: "0.9rem",
                },
                "&:hover": {
                  background: "linear-gradient(to right, #FF005C, #47B5FF)",
                  color: "#000000",
                  borderColor: "transparent",
                },
              }}
              
            >
              Take me back
            </Button>
      </div>

      {/* Chat Bubbles */}
      <div className="absolute bottom-24 left-4 sm:left-1/4 ">
        <div className="bg-white text-xs sm:text-sm text-gray-800 px-4 py-2 rounded-xl shadow-lg max-w-[200px]">
          Where am I? 🤔
        </div>
      </div>
      <div className="absolute bottom-10 right-4 sm:right-1/4 ">
        <div className="bg-white text-xs sm:text-sm text-gray-800 px-4 py-2 rounded-xl shadow-lg max-w-[200px]">
          This isn’t a real room! 🚫
        </div>
      </div>
    </div>
  );
};

export default NotFound;
