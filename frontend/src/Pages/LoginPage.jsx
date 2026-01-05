import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import Layout_1 from "../Layout/HomeLayout";
import { loginUser } from "../Redux/Slices/authSlice";

const LoginPage = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  })

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleChange = async (e) => {
    const {name, value} = e.target;

    setLoginData({
      ...loginData, [name]: value
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault();

    if(!loginData.email || !loginData.password){
      toast.error("please fill all the fields");
      return;
    }

    const res = await dispatch(loginUser(loginData));

    if(res.payload?.success){
      navigate("/chat");

      setLoginData({
        email: "",
        password: ""
      })
    }
  }

  return (
    <Layout_1>
      <Box
        className="min-h-screen flex items-center justify-center px-4 md:px-6 lg:px-8"
        style={{
          background: "linear-gradient(135deg,#FF80A4 0%, #AEE2FF 40%,#AEE2FF 50%, #FF80A4 100%)",
        }}
      >
        <Paper
          elevation={6}
          className="p-5 sm:p-6 md:p-8 rounded-3xl shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
          style={{ backgroundColor: "#ffffff" }}
        >
          <Typography
            variant="h4"
            className="text-center font-bold"
            sx={{
              color: "#FF005C",
              mb: 2,
              fontSize: {
                xs: "1.5rem",
                sm: "1.8rem",
                md: "2.2rem",
              },
            }}
          >
            Welcome Back
          </Typography>

          <form className="space-y-4 sm:space-y-5">
            <TextField
              fullWidth
              label="Email"
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              variant="outlined"
              InputLabelProps={{ style: { color: "#FF005C" } }}
              sx={{
                "& input": { color: "#2b2b2b" },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "0.75rem",
                  "& fieldset": {
                    borderColor: "#FF005C",
                  },
                  "&:hover fieldset": {
                    borderColor: "#FF005C",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#FF005C",
                  },
                },
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              variant="outlined"
              InputLabelProps={{ style: { color: "#FF005C" } }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={togglePasswordVisibility}
                      edge="end"
                      sx={{ color: "#FF005C" }}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& input": { color: "#2b2b2b" },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "0.75rem",
                  "& fieldset": {
                    borderColor: "#FF005C",
                  },
                  "&:hover fieldset": {
                    borderColor: "#FF005C",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#FF005C",
                  },
                },
              }}
            />

            <Button
              variant="contained"
              fullWidth
              type="submit"
              onClick={handleLogin}
              sx={{
                backgroundColor: "#FF005C",
                ":hover": {
                  backgroundColor: "#e60052",
                  boxShadow: "0 0 10px rgba(255, 0, 92, 0.4)",
                },
                paddingY: "0.8rem",
                fontWeight: "600",
                fontSize: "1rem",
                borderRadius: "0.75rem",
                textTransform: "none",
                color: "#ffffff",
                mt: 1,
              }}
            >
              Login
            </Button>
          </form>

          <Typography
            variant="body2"
            className="text-center"
            sx={{
              color: "#2b2b2b",
              marginTop: "1.5rem",
              fontSize: "1rem",
            }}
          >
            Don’t have an account?{" "}
            <Link to={"/signup"}>
              <span
                className=" text-[#FF005C] font-bold cursor-pointer hover:underline decoration-blue-500 decoration-1.5  underline-offset-4"
              >
                Sign Up
              </span>
            </Link>
          </Typography>

          <Typography
            variant="body2"
            className="text-center"
            sx={{
              color: "#2b2b2b",
              marginTop: "0.5rem",
              fontSize: "1rem",
            }}
          >
            <Link to={"/forgot-password"}>
              <span className="text-[#47B5FF] font-semibold cursor-pointer hover:underline decoration-orange-600 decoration-1.5 transition-all ease-in-out  underline-offset-2">
                Forgot Password
              </span>
            </Link>
          </Typography >
        </Paper>
      </Box>
    </Layout_1>
    
  );
};

export default LoginPage;
