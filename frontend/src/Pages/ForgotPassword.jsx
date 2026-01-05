import { Button, TextField } from "@mui/material";
import React, { useState } from "react";

import LogoText from "../assets/logoText.png";
import Logo from "../assets/talkilogo.png";
import HomeLayout from "../Layout/HomeLayout";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    console.log("Sending reset link to:", email);
    // Add API call here to send reset link
  };

  const handleGoBack = () => {
    window.history.back(); // Or use `navigate("/login")` if using React Router
  };

  return (
    <HomeLayout>
      <div
        className="min-h-screen flex items-center justify-center p-2 sm:p-6 md:p-10"
        style={{
          background:
            "linear-gradient(135deg,#FF80A4 0%, #AEE2FF 40%,#AEE2FF 50%, #FF80A4 100%)",
        }}
      >
        <div className="max-w-xl lg:max-w-6xl w-full flex flex-col lg:flex-row h-full overflow-hidden rounded-2xl shadow-2xl">
          {/* Left Branding */}
          <div className="bg-white flex-1 p-6 sm:p-10 text-center space-y-6 flex flex-col justify-center gap-y-8 rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl">
            <div className="w-full flex flex-col gap-y-4">
              <div className="relative p-1 max-w-[12rem] sm:max-w-[16rem] mx-auto bg-black rounded-xl overflow-hidden hover:scale-105 transition duration-300 ease-in-out">
                <div className="absolute -inset-[10px] rounded-[1rem] bg-gradient-to-r from-[#FF005C] via-[#FF47AE] to-[#47B5FF] blur-[10px] opacity-100 animate-spinGlow z-0"></div>
                <div className="relative z-10 p-4 bg-black rounded-xl flex flex-row align-middle justify-center gap-1 sm:gap:2">
                  <img src={Logo} alt="logo" className="w-auto h-10 sm:h-12" />
                  <img src={LogoText} alt="text" className="w-auto h-9 sm:h-12" />
                </div>
              </div>
              <h2 className=" font-thin text-center tracking-widest text-[1.2rem] smaller-than-330:text-[0.9rem]">Chat Made Simple</h2>
            </div>
            <p className="text-gray-700 text-sm sm:text-base max-w-md mx-auto text-left">
              <span className="font-semibold">
                Forgot Your Password? We’ve Got You Covered!
              </span>
              <span className="font-thin">
                Enter your email address, and we’ll send you a link to reset your
                password. Get back to chatting in no time!
              </span>
            </p>
          </div>

          {/* Divider for desktop (vertical) */}
          <div
            className="hidden lg:block"
            style={{
              width: "2px",
              background: "linear-gradient(180deg, #FF80A4, #AEE2FF, #FF80A4)",
            }}
          ></div>

          {/* Divider for mobile (horizontal) */}
          <div
            className="block lg:hidden w-full"
            style={{
              height: "2px",
              background: "linear-gradient(90deg, #FF80A4, #AEE2FF, #FF80A4)",
            }}
          ></div>

          {/* Right Forgot Password Card */}
          <div className="bg-white flex-1 py-8 px-2 sm:p-8 text-center space-y-6 flex flex-col justify-center items-center rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#FF005C]">
              Forgot <span className="text-[#47B5FF]">Password?</span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base">
              Enter your email to receive a reset link:
            </p>

            <TextField
              label="Email"
              type="email"
              variant="outlined"
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              sx={{
                  "& .MuiInputBase-input": {
                  backgroundColor: "#FF005C10",
                  borderRadius: "8px",
                  fontWeight: "semibold",
                  color: "#000000",
                  },
                  "& .MuiInputBase-root.Mui-focused .MuiInputBase-input": {
                  backgroundColor: "#FFFFFF",
                  color: "#000000",
                  },
                  "& fieldset": {
                  borderColor: "#FF005C",
                  },
                  "&:hover fieldset": {
                  borderColor: "#FF005C",
                  },
                  "&.Mui-focused fieldset": {
                  borderColor: "#47B5FF",
                  },
              }}
              />


            <Button
              variant="contained"
              onClick={handleSubmit}
              sx={{
                backgroundColor: "#47B5FF",
                textTransform: "none",
                fontWeight: "bold",
                ":hover": {
                  backgroundColor: "#289FD9",
                },
              }}
              fullWidth
            >
              Send Reset Link
            </Button>

            <Button
              variant="outlined"
              onClick={handleGoBack}
              sx={{
                mt: 2,
                color: "#FF005C",
                borderColor: "#FF005C",
                textTransform: "none",
                fontWeight: "bold",
                ":hover": {
                  backgroundColor: "#FFEDF1",
                  borderColor: "#FF005C",
                },
              }}
              fullWidth
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    </HomeLayout>
    
  );
};

export default ForgotPassword;
