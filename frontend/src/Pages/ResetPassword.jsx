import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Button, IconButton, InputAdornment,TextField } from "@mui/material";
import React, { useState } from "react";

import LogoText from "../assets/logoText.png";
import Logo from "../assets/talkilogo.png";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleReset = () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Resetting password to:", newPassword);
    // Add API call here to reset the password
  };

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-2 sm:p-6 md:p-10"
      style={{
        background:
          "linear-gradient(135deg,#FF80A4 0%, #AEE2FF 40%,#AEE2FF 50%, #FF80A4 100%)",
      }}
    >
      <div className="max-w-xl lg:max-w-6xl flex flex-col lg:flex-row h-full overflow-hidden rounded-2xl shadow-2xl">
        {/* Left Branding */}
        <div className="bg-white flex-1 p-6 sm:p-10 text-center space-y-6 flex flex-col justify-center gap-y-8 rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl">
          <div className="w-full flex flex-col gap-y-2 md:gap-y-4">
            <div className="relative p-1 max-w-[12rem] sm:max-w-[16rem] mx-auto bg-black rounded-xl overflow-hidden hover:scale-105 transition duration-300 ease-in-out">
              <div className="absolute -inset-[10px] rounded-[1rem] bg-gradient-to-r from-[#FF005C] via-[#FF47AE] to-[#47B5FF] blur-[10px] opacity-100 animate-spinGlow z-0"></div>
              <div className="relative z-10 p-4 bg-black rounded-xl flex flex-row align-middle justify-center gap-1 sm:gap:2">
                <img src={Logo} alt="logo" className="w-auto h-10 sm:h-12" />
                <img src={LogoText} alt="text" className="w-auto h-9 sm:h-12" />
              </div>
            </div>
            <h2 className=" font-thin tracking-widest text-[1.2rem] smaller-than-330:text-[0.9rem]">Chat Made Simple</h2>
          </div>
          <p className="text-gray-700 text-sm sm:text-base max-w-md mx-auto text-left">
            <span className="font-semibold">Set Your New Password</span>
            <span className="font-thin">
              {" "}
              Please enter a secure password and confirm it to complete the
              reset process.
            </span>
          </p>
        </div>

        {/* Divider for desktop */}
        <div
          className="hidden lg:block"
          style={{
            width: "2px",
            background: "linear-gradient(180deg, #FF80A4, #AEE2FF, #FF80A4)",
          }}
        ></div>

        {/* Divider for mobile */}
        <div
          className="block lg:hidden w-full"
          style={{
            height: "2px",
            background: "linear-gradient(90deg, #FF80A4, #AEE2FF, #FF80A4)",
          }}
        ></div>

        {/* Right Reset Password Card */}
        <div className="bg-white flex-1 py-8 px-4 sm:p-8 md:p-12 lg:p-8 text-center space-y-6 flex flex-col justify-center items-center rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FF005C]">
            Reset <span className="text-[#47B5FF]">Password</span>
          </h2>

          <p className="text-gray-600 text-sm sm:text-base">
            Enter and confirm your new password below:
          </p>

          <TextField
            type={showNewPassword ? "text" : "password"}
            label="New Password"
            variant="outlined"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowNewPassword((prev) => !prev)} edge="end">
                    {showNewPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#FF005C10",
                borderRadius: "8px",
                "& fieldset": {
                  borderColor: "#FF005C",
                },
                "&:hover fieldset": {
                  borderColor: "#FF005C",
                },
                "&.Mui-focused": {
                  backgroundColor: "#FFFFFF",
                  "& fieldset": {
                    borderColor: "#47B5FF",
                  },
                },
              },
              input: {
                fontWeight: "semibold",
                color: "#000000",
              },
            }}
          />




          <TextField
            type={showConfirmPassword ? "text" : "password"}
            variant="outlined"
            label="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowConfirmPassword((prev) => !prev)} edge="end">
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#FF005C10",
                borderRadius: "8px",
                "& fieldset": {
                  borderColor: "#FF005C",
                },
                "&:hover fieldset": {
                  borderColor: "#FF005C",
                },
                "&.Mui-focused": {
                  backgroundColor: "#FFFFFF",
                  "& fieldset": {
                    borderColor: "#47B5FF",
                  },
                },
              },
              input: {
                fontWeight: "semibold",
                color: "#000000",
              },
            }}
          />


          <Button
            variant="contained"
            onClick={handleReset}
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
            Reset Password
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
            Go To Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
