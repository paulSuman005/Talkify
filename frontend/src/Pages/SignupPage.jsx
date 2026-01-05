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
import { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { isEmail, isValidPassword } from "../Helpers/regexMatcher";
import HomeLayout from "../Layout/HomeLayout";
import { createAccount } from "../Redux/Slices/authSlice";
import { setSignupStatus } from "../utils/signupHelper";

const SignupPage = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const {name, value} = e.target;
    setSignupData({...signupData, [name]: value});
  }

  const createNewAccount = async (e) => {
    e.preventDefault();

    if(!signupData.email || !signupData.name || !signupData.password){
      toast.error("please fill all the fields");
      return;
    }
    
    //checking the length of name
    if(signupData.name.length < 5) {
      toast.error("Name should be atleast of 5 characters");
      return;
    }

    //validate the email
    if(!isEmail(signupData.email)) {
      toast.error("Invalid email id");
      return;
  }

  // validate the password
  if(!isValidPassword(signupData.password)) {
      toast.error("Password should be 6 - 16 character long with atleast a number and special character");
      return;
  }

  const response = await dispatch(createAccount(signupData));

  if(response?.payload?.success) {
    setSignupStatus("email", signupData.email);
    setSignupStatus("name", signupData.name);
    
    navigate('/signup/verify-email');
  }

  setSignupData({
    name: "",
    email: "",
    password: ""
  })

}

  return (
    <HomeLayout >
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
            Create Your Account
          </Typography>

          <form className="space-y-4 sm:space-y-5">
            <TextField
              fullWidth
              label="Name"
              variant="outlined"
              onChange={handleChange}
              name="name"
              value={signupData.name}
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
              label="Email"
              type="email"
              variant="outlined"
              onChange={handleChange}
              name="email"
              value={signupData.email}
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
              type={showPassword ? "text" : "password"}
              variant="outlined"
              onChange={handleChange}
              name="password"
              value={signupData.password}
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
              fullWidth
              variant="contained"
              onClick={createNewAccount}
              sx={{
                backgroundColor: "#FF005C",
                color: "#ffffff",
                textTransform: "none",
                fontWeight: "600",
                fontSize: "1rem",
                py: 1.5,
                borderRadius: "0.75rem",
                mt: 1,
                ":hover": {
                  backgroundColor: "#e60052",
                  boxShadow: "0 0 10px rgba(255, 0, 92, 0.4)",
                },
              }}
            >
              Sign Up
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
              already have an account?{" "}
              <Link to={"/login"}>
                <span
                  className=" text-[#FF005C] font-bold cursor-pointer hover:underline decoration-blue-500 decoration-1.5  underline-offset-4"
                >
                  Login
                </span>
              </Link>
          </Typography>
        </Paper>
      </Box>
    </HomeLayout>
    
  );
};

export default SignupPage;