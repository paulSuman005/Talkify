import { Button, TextField } from "@mui/material";
import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { completeUserProfile } from "../Redux/Slices/authSlice";
import { getSignupStatus } from "../utils/signupHelper";

const CompleteProfile = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  
  const fileInputRef = useRef(null);
  const {name, email} = getSignupStatus();
  const [profileData, setProfileData] = useState({
    username: "",
    bio: "",
    avatar: ""
  });
  const [profilePic, setProfilePic] = useState(null);

  const handleChange = (e) => {
    const {name, value} = e.target;

    setProfileData({...profileData, [name]: value});
  }

  const handleRemovePhoto = () => {
    if (profilePic) {
      setProfilePic("");
      setProfileData({ ...profileData, avatar: "" });
    }
  }

  const handleImageClick = () => {
    fileInputRef.current.click(); 
  };

  const getImage = (e) => {
    e.preventDefault();

    const uploadedImage = e.target.files[0];

    if(uploadedImage) {
      setProfileData({...profileData, avatar: uploadedImage});
    }

    const fileReader = new FileReader();
    fileReader.readAsDataURL(uploadedImage);
    fileReader.addEventListener("load", function () {
      setProfilePic(this.result);
    })
  }

  const completeProfile = async (e) => {
    e.preventDefault();

    if(!profileData.username){
      return toast.error("please fill the user name");
    }

    const formData = new FormData();

    formData.append("username", profileData.username);
    formData.append("email", email);
    formData.append("avatar", profileData.avatar);
    
    if(profileData.bio.length > 0){
      formData.append("bio", profileData.bio);
    }

    const res = await dispatch(completeUserProfile(formData));
    
    if(res.payload?.success){
      localStorage.removeItem('signupData');
      navigate('/chat');
    }
  }

  const handleCancle = () => {
    setProfileData({
      username: "",
      bio: "",
      avatar: ""
    })

    setProfilePic("");

    navigate(-1);
  }

  return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#FF80A4] via-[#AEE2FF] to-[#FF80A4]">
        <div className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-10">
          <form className="w-full max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-4xl bg-white rounded-2xl shadow-2xl p-5 sm:p-8 lg:p-12">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#FF005C] mb-6 lg:mb-10">
              Your Profile
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Profile Picture Section */}
              <div className="flex flex-col items-center">
                <div
                  className="relative w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 cursor-pointer"
                  onClick={handleImageClick}
                >
                  <img
                    src={profilePic}
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full border-4 border-[#FF005C]"
                  />
                  <button
                    type="button"
                    onClick={() => handleImageClick}
                    className="absolute bottom-0 right-0 bg-[#FF005C] text-white p-1 rounded-full shadow-md hover:bg-[#e60052] transition text-xs"
                  >
                    ✎
                  </button>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={getImage}
                  />
                </div>
                <p
                  onClick={handleRemovePhoto}
                  className="text-xs sm:text-sm text-gray-500 mt-2 cursor-pointer hover:text-[#FF005C]"
                >
                  {profilePic ? "Remove Photo" : "Add Photo"}
                </p>
              </div>

              {/* Form Fields */}
              <div className="md:col-span-2 flex flex-col gap-4">
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  value={name}
                  variant="outlined"
                  size="small"
                  InputProps={{
                    sx: { fontSize: { xs: "0.9rem", lg: "1.1rem" } },
                  }}
                  InputLabelProps={{
                    sx: { fontSize: { xs: "0.8rem", lg: "1rem" } },
                  }}
                  sx={{
                    "& label": { color: "#FF005C" },
                    "& fieldset": { borderColor: "#FF005C" },
                  }}
                />

                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  value={email}
                  variant="outlined"
                  size="small"
                  InputProps={{
                    readOnly: true,
                    sx: { fontSize: { xs: "0.9rem", lg: "1.1rem" } },
                  }}
                  InputLabelProps={{
                    sx: { fontSize: { xs: "0.8rem", lg: "1rem" } },
                  }}
                  sx={{
                    "& label": { color: "#FF005C" },
                    "& fieldset": { borderColor: "#FF005C" },
                  }}
                />

                <TextField
                  fullWidth
                  label="Username"
                  name="username"
                  value={profileData.username}
                  variant="outlined"
                  onChange={handleChange}
                  size="small"
                  InputProps={{
                    sx: { fontSize: { xs: "0.9rem", lg: "1.1rem" } },
                  }}
                  InputLabelProps={{
                    sx: { fontSize: { xs: "0.8rem", lg: "1rem" } },
                  }}
                  sx={{
                    "& label": { color: "#47B5FF" },
                    "& fieldset": { borderColor: "#47B5FF" },
                  }}
                />

                <TextField
                  fullWidth
                  label="Bio"
                  name="bio"
                  value={profileData.bio}
                  onChange={handleChange}
                  variant="outlined"
                  size="small"
                  multiline
                  rows={3}
                  InputProps={{
                    sx: { fontSize: { xs: "0.9rem", lg: "1.1rem" } },
                  }}
                  InputLabelProps={{
                    sx: { fontSize: { xs: "0.8rem", lg: "1rem" } },
                  }}
                  sx={{
                    "& label": { color: "#2b2b2b" },
                    "& fieldset": { borderColor: "#AEE2FF" },
                  }}
                />

                <div className="flex flex-wrap justify-end gap-2 pt-4">
                  <Button
                    variant="outlined"
                    onClick={handleCancle}
                    sx={{
                      borderColor: "#47B5FF",
                      color: "#47B5FF",
                      fontSize: { xs: "0.8rem", sm: "0.9rem", lg: "1rem" },
                      px: { xs: 2, sm: 3 },
                      textTransform: "none",
                      ":hover": {
                        backgroundColor: "#47B5FF",
                        color: "#fff",
                      },
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    onClick={completeProfile}
                    sx={{
                      backgroundColor: "#FF005C",
                      color: "#ffffff",
                      fontSize: { xs: "0.8rem", sm: "0.9rem", lg: "1rem" },
                      px: { xs: 2, sm: 3 },
                      textTransform: "none",
                      ":hover": {
                        backgroundColor: "#e60052",
                      },
                    }}
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
  );
};

export default CompleteProfile;
