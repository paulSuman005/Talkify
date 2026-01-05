import { Input } from "@mui/material";
import { useState } from "react";
import toast from "react-hot-toast";
import { MdOutlineArrowBackIosNew } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import LogoText from "../assets/logoText.png";
import Logo from "../assets/talkilogo.png";
import { logoutUser, updateProfile } from "../Redux/Slices/authSlice";

export default function ProfilePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userData = useSelector((state) => state.auth);

  const [profileData, setProfileData] = useState({
    name: userData.data.name || "",
    bio: userData.data.bio || "",
    avatar: null,
  });

  const [profileImage, setProfileImage] = useState(
    userData.data.avatar?.secure_url || "/default-avatar.png"
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const getImage = (event) => {
    const uploadedImage = event.target.files[0];
    if (uploadedImage) {
      setProfileData({...profileData, avatar: uploadedImage});

      const fileReader = new FileReader();
      fileReader.readAsDataURL(uploadedImage);
      fileReader.onload = () => {
        setProfileImage(fileReader.result);
      };
    }
  };

  const handleLogout = async () => {
    const res = await dispatch(logoutUser());
    if (res.payload?.success) {
      navigate("/login");
    }
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("name", profileData.name);
      formData.append("bio", profileData.bio);
      if (profileData.avatar) {
        formData.append("avatar", profileData.avatar);
      }

      const res = await dispatch(updateProfile(formData));
      if (res.payload?.success) {
        toast.success("Profile updated successfully!");
      } else {
        toast.error(res.payload?.message || "Update failed");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="w-full bg-black text-white px-6 py-5 flex items-center justify-between shadow-md">
        <div className="w-full mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src={Logo} alt="Talkify Logo Icon" className="h-8 w-auto" />
              <img src={LogoText} alt="Talkify Logo Text" className="h-8 w-auto" />
            </div>

            <div className="flex items-center gap-3">
              <button
                className="text-[#FF005C] font-semibold rounded-md text-[0.75rem] sm:text-[0.85rem] md:text-base px-3 sm:px-5 md:px-6 py-1 border-2 border-[#47B5FF] transition hover:border-[#000] hover:bg-gradient-to-r hover:from-[#FF005C] hover:to-[#47B5FF] hover:text-white"
                onClick={handleLogout}
              >
                Logout
              </button>

              <button
                aria-label="Go Back"
                onClick={() => navigate(-1)}
                className="text-[#FF005C] font-semibold rounded-md text-[0.75rem] sm:text-[0.85rem] md:text-base px-3 py-1 border-2 border-[#47B5FF] transition hover:border-[#000] hover:bg-gradient-to-r hover:from-[#FF005C] hover:to-[#47B5FF] hover:text-white"
              >
                <MdOutlineArrowBackIosNew size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main */}
      <div className="grid grid-cols-1 md:grid-cols-2 flex-grow bg-gradient-to-br from-[#FF80A4] via-[#AEE2FF] to-[#FF80A4]">
        {/* Left: Avatar */}
        <div className="flex flex-col items-center justify-center p-8 bg-[#FF005C] text-white">
          <div className="relative w-40 h-40 mb-4 group">
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full rounded-full object-cover border-4 border-white shadow-xl group-hover:scale-105 transition-transform duration-300"
            />
            <label className="absolute bottom-0 right-0 bg-white text-black rounded-full p-2 cursor-pointer shadow-md hover:bg-gray-200 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-5 h-5"
                color="#FF005C"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.862 3.487a2.25 2.25 0 113.182 3.182L7.125 19.586a4.5 4.5 0 01-1.897 1.13l-2.403.686.686-2.403a4.5 4.5 0 011.13-1.897L16.862 3.487z"
                />
              </svg>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={getImage}
              />
            </label>
          </div>
          <h2 className="text-2xl font-bold">{userData.data.name}</h2>
          <p className="text-lg text-white/80">{userData.data.username}</p>
        </div>

        {/* Right: Form */}
        <div className="flex flex-col justify-center px-6 sm:px-10 py-12 bg-[#DFF6FF]">
          <h1 className="text-3xl font-bold text-[#06283D] mb-6">My Profile</h1>
          <div className="space-y-5">
            <div>
              <label className="block font-semibold text-[#1363DF] mb-1">Full Name</label>
              <Input
                fullWidth
                name="name"
                value={profileData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block font-semibold text-[#1363DF] mb-1">Username</label>
              <Input
                fullWidth
                disabled
                value={userData.data.username}
                sx={{
                  color: "#333",
                  opacity: 0.8,
                  "& .MuiInputBase-input.Mui-disabled": {
                    WebkitTextFillColor: "#333",
                  },
                }}
              />
            </div>

            <div>
              <label className="block font-semibold text-[#1363DF] mb-1">Bio</label>
              <Input
                fullWidth
                name="bio"
                value={profileData.bio}
                onChange={handleChange}
                placeholder="Your bio here..."
              />
            </div>

            <div>
              <label className="block font-semibold text-[#1363DF] mb-1">Email</label>
              <Input
                fullWidth
                disabled
                value={userData.data.email}
                sx={{
                  color: "#333",
                  opacity: 0.9,
                  "& .MuiInputBase-input.Mui-disabled": {
                    WebkitTextFillColor: "#333",
                  },
                }}
              />
            </div>

            <button
              onClick={handleSave}
              className="mt-6 bg-[#47B5FF] text-white px-6 py-2 rounded-xl hover:bg-[#1363DF] transition"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
