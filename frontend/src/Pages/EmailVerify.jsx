import { Button } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import LogoText from "../assets/logoText.png";
import Logo from "../assets/talkilogo.png";
import { resendOtpToVerifyEmail, verifyUserEmail } from "../Redux/Slices/authSlice";
import { getSignupStatus, setSignupStatus } from "../utils/signupHelper";

const VerifyEmail = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [timer, setTimer] = useState(180);
  const [canResend, setCanResend] = useState(false);
  const [visibleIndexes, setVisibleIndexes] = useState(new Set());
  const inputsRef = useRef([]);
  const {email, isEmailVerified} = getSignupStatus();  

useEffect(() => {
  if (!email) {
    toast.error("please re-signup");
    navigate("/signup");
  } else if (isEmailVerified === true) {
    navigate("/signup/complete-profile");
  }
}, [email, isEmailVerified, navigate]);


  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timer <= 0) {
      setCanResend(true);
      return;
    }
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    setVisibleIndexes((prev) => new Set(prev).add(index));
    setTimeout(() => {
      setVisibleIndexes((prev) => {
        const newSet = new Set(prev);
        newSet.delete(index);
        return newSet;
      });
    }, 500);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const updatedOtp = [...otp];
        updatedOtp[index] = "";
        setOtp(updatedOtp);
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputsRef.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasteData = e.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(pasteData)) {
      const pastedOtp = pasteData.split("");
      setOtp(pastedOtp);
      pastedOtp.forEach((digit, idx) => {
        inputsRef.current[idx].value = digit;
        setVisibleIndexes((prev) => new Set(prev).add(idx));
        setTimeout(() => {
          setVisibleIndexes((prev) => {
            const newSet = new Set(prev);
            newSet.delete(idx);
            return newSet;
          });
        }, 500);
      });
      inputsRef.current[5]?.focus();
    }
    e.preventDefault();
  };

  const resendOtp = async () => {
    setOtp(new Array(6).fill(""));
    setTimer(180);
    setCanResend(false);
    inputsRef.current[0]?.focus();

    const res = await resendOtpToVerifyEmail(email);

    if(!res.payload?.success){
      toast.error("failed resend otp, please try again for signup");
      navigate("/signup");
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    if(enteredOtp.length !== 6) {
      toast.error("please entered your 6 digits otp");
      return;
    }

    const res = await dispatch(verifyUserEmail({email, otp: enteredOtp}));

    console.log("response of signup : ", res);

    if(res.payload?.success){
      setSignupStatus("isEmailVerified", true);
      navigate("/signup/complete-profile")
    }

    setOtp([0,0,0,0,0,0]);
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-2 sm:p-6 md:p-10"
      style={{
        background:
          "linear-gradient(135deg,#FF80A4 0%, #AEE2FF 40%,#AEE2FF 50%, #FF80A4 100%)",
      }}
    >
        <div className=" max-w-xl lg:max-w-6xl flex flex-col lg:flex-row h-full overflow-hidden rounded-2xl shadow-2xl">
            {/* Left Branding */}
            <div className="bg-white flex-1 p-6 sm:p-10 text-center space-y-6 flex flex-col justify-center gap-y-8 rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl">
                <div className="w-full flex flex-col gap-y-4">
                    <div className="relative p-1 max-w-[12rem] sm:max-w-[16rem] mx-auto bg-black rounded-xl overflow-hidden hover:scale-105 transition duration-300 ease-in-out">
                        <div className="absolute -inset-[10px] rounded-[1rem] bg-gradient-to-r from-[#FF005C] via-[#FF47AE] to-[#47B5FF] blur-[10px] opacity-100 animate-spinGlow z-0"></div>

                            <div className="relative z-10 p-4 bg-black rounded-xl   flex flex-row align-middle justify-center gap-1 sm:gap:2">
                                {/* <div className="text-4xl sm:text-5xl font-extrabold tracking-wide">
                                    <span className="text-[#FF005C]">Talk</span>
                                    <span className="text-[#47B5FF]">ify</span>
                                </div> */}
                                <img src={Logo} alt=""  className="w-auto h-10 sm:h-12"/>
                                <img src={LogoText} alt="" className="w-auto h-9 sm:h-12"/>
                            </div>
                    </div>
                    <h2>Chat Made Simple</h2>
                </div>
                    <p className="text-gray-700 text-sm sm:text-base max-w-md mx-auto text-left">
                        <span className="font-semibold">
                            Get Onboard with Talkify — Jumpstart Your Communication Journey!
                        </span>
                        <span className="font-thin">
                            Stay connected, collaborate smarter, and elevate every conversation.
                        </span> <br />
                        Check your email and enter the OTP to verify. Then dive into chat — connect
                        with your friends and enjoy seamless messaging and video calls.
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

            {/* Right OTP Card */}
            <div className="bg-white flex-1 py-8 px-2 sm:p-8 text-center space-y-6 flex flex-col justify-center items-center rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#FF005C]">
                    Email <span className="text-[#47B5FF]">Verification</span>
                </h2>

                <p className="text-gray-600 text-sm sm:text-base">
                    An OTP is sent to your email:
                </p>

                <input
                    type="email"
                    value={email}
                    disabled
                    className="w-full bg-[#FF005C10] px-4 py-2 rounded-lg text-center font-semibold text-[#47B5FF] text-sm sm:text-base cursor-not-allowed border border-[#FF005C]"
                />

                <div
                    onPaste={handlePaste}
                    className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mt-2 sm:flex-nowrap w-full"
                >
                    {otp.map((digit, idx) => (
                    <input
                        key={idx}
                        ref={(el) => (inputsRef.current[idx] = el)}
                        type={visibleIndexes.has(idx) ? "text" : "password"}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(e, idx)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                        className="w-12 h-12 sm:w-14 sm:h-14 text-center text-lg sm:text-xl rounded-lg border outline-none transition-all duration-200"
                        style={{ borderColor: "#FFA500" }}
                        onFocus={(e) => {
                        e.target.style.borderColor = "#47B5FF";
                        e.target.style.boxShadow = "0 0 6px rgba(71, 181, 255, 0.6)";
                        }}
                        onBlur={(e) => {
                        e.target.style.borderColor = "#FFA500";
                        e.target.style.boxShadow = "none";
                        }}
                    />
                    ))}
                </div>

                <div className="text-gray-600 text-sm mt-4">
                    {canResend ? (
                    <Button
                        variant="outlined"
                        onClick={resendOtp}
                        sx={{
                        borderColor: "#FF005C",
                        color: "#FF005C",
                        textTransform: "none",
                        ":hover": {
                            borderColor: "#FF005C",
                            backgroundColor: "#FF005C10",
                        },
                        }}
                    >
                        Resend OTP
                    </Button>
                    ) : (
                    <span>
                        Resend OTP in
                        <span className="text-[#FF005C] font-semibold">
                        {" "}
                        {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}
                        </span>
                    </span>
                    )}
                </div>

                <Button
                    onClick={handleVerify}
                    variant="contained"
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
                    Verify OTP
                </Button>
            </div>

        </div>
    </div>
  );
};

export default VerifyEmail;


