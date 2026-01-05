import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import {
  Box,
  Container,
  Divider,
  Fade,
  Grid,
  IconButton,
  Paper,
  Typography} from "@mui/material";
import React, { useEffect,useState } from "react";

import HomeLayout from "../Layout/HomeLayout";

const carouselItems = [
  {
    title: "Our Mission",
    description:
      "To connect people through seamless and secure communication, empowering them to share, collaborate, and engage.",
    image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Innovative Design",
    description:
      "We prioritize intuitive interfaces, bringing simplicity and elegance to everyday communication.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Global Reach",
    description:
      "Talkify bridges distances, allowing individuals and businesses from all over the world to communicate without boundaries.",
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Security & Privacy",
    description:
      "We are committed to ensuring your privacy, offering encrypted communication to protect your conversations.",
    image: "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "24/7 Support",
    description:
      "Our dedicated customer support team is available round the clock to assist you with any queries or issues.",
    image: "https://images.pexels.com/photos/3184463/pexels-photo-3184463.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Cross-Platform Accessibility",
    description:
      "Whether on desktop, mobile, or tablet, Talkify works seamlessly across all your devices.",
    image: "https://images.pexels.com/photos/3182741/pexels-photo-3182741.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "User-Friendly Interface",
    description:
      "Our interface is designed to be simple and easy to use, ensuring smooth communication for everyone.",
    image: "https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Seamless Integration",
    description:
      "Talkify integrates with your favorite tools and apps, making it easy to stay connected and organized.",
    image: "https://images.pexels.com/photos/3184353/pexels-photo-3184353.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

  

const AboutUs = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 2000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === carouselItems.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? carouselItems.length - 1 : prev - 1));
  };

  return (
    <HomeLayout>
      <Box
        sx={{
          minHeight: "100vh",
          py: 8,
          background: "linear-gradient(135deg, #FF80A4, #AEE2FF, #FF80A4)",
        }}
      >
        <Container maxWidth="lg">
          <Paper
            elevation={6}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              borderRadius: 4,
              overflow: "hidden",
              maxWidth: {
                xs: "100%", md: "80%", lg: "100%"
              },
              marginX: "auto"
            }}
          >
            {/* Left Card */}
            <div className="flex-1 p-10 bg-white rounded-lg shadow-md flex flex-col justify-between space-y-6">
                {/* Section 1: Heading */}
                <div className="w-full flex flex-col gap-y-4 ">
                  <div className="relative p-1 mx-auto max-w-[18rem] smaller-than-330:w-[11rem] bg-black rounded-xl overflow-hidden hover:scale-105 transition duration-300 ease-in-out">
                    <div className="absolute -inset-[10px] rounded-[1rem] bg-gradient-to-r from-[#FF005C] via-[#FF47AE] to-[#47B5FF] blur-[10px] opacity-100 animate-spinGlow z-0"></div>

                    <div className="relative z-10 p-4 bg-black rounded-xl">
                      <div className="text-5xl font-extrabold tracking-wide smaller-than-330:text-4xl text-center">
                        <span className="text-[#FF005C]">Talk</span>
                        <span className="text-[#47B5FF]">ify</span>
                      </div>
                    </div>
                  </div>
                  <h2 className=" font-thin text-center tracking-widest text-[1.2rem] smaller-than-330:text-[0.9rem]">Chat Made Simple</h2>
                </div>
                

                {/* Section 2: Description */}
                <div>
                    <h2 className="text-1.5xl sm:text-2xl font-semibold text-[#FF005C] mb-2">
                        Discover Talkify
                    </h2>
                    <p className="text-[#555] text-md">
                    Connect, collaborate, and communicate effortlessly with Talkify. Whether it’s for quick chats or seamless video calls, we’ve got you covered.
                    </p>
                </div>

                {/* Section 3: Features */}
                <div>
                    {/* SVG Gradient Definition */}
                    <svg width="0" height="0" className="absolute">
                    <defs>
                        <linearGradient id="talkifyGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FF005C" />
                        <stop offset="100%" stopColor="#47B5FF" />
                        </linearGradient>
                    </defs>
                    </svg>

                    <ul className="space-y-1">
                    <li className="flex items-center gap-3">
                        <svg width="28" height="auto" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M7 8h10M7 12h4m-4 4h6M5 20l1.25-3.75A8 8 0 1120 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-6-2z"
                            stroke="url(#talkifyGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        </svg>
                        <span> <span className="font-semibold">Instant Messaging:</span> Stay in touch with anyone, anytime.</span>
                    </li>

                    <li className="flex items-center gap-3">
                        <svg width="28" height="auto" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 8h8a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4a2 2 0 012-2z"
                            stroke="url(#talkifyGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        </svg>
                        <span> <span className="font-semibold">Group Video Calls:</span>  Effortless, HD video for teams and friends.</span>
                    </li>

                    <li className="flex items-center gap-3">
                        <svg width="28" height="auto" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 0117 0z"
                            stroke="url(#talkifyGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <rect
                            x="9"
                            y="10"
                            width="6"
                            height="5"
                            rx="1"
                            stroke="url(#talkifyGradient)"
                            strokeWidth="2"
                        />
                        <path
                            d="M12 10V9a1.5 1.5 0 013 0v1"
                            stroke="url(#talkifyGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        </svg>
                        <span> <span className=" font-semibold">End-to-End Encryption:</span>  Your privacy, our priority.</span>
                    </li>

                    <li className="flex items-center gap-3">
                        <svg width="28" height="auto" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M4 16v1a2 2 0 002 2h5m5 0h4a2 2 0 002-2V7a2 2 0 00-2-2h-4m-5 0H6a2 2 0 00-2 2v1"
                            stroke="url(#talkifyGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M8 12h8m-8 4h8M8 8h8"
                            stroke="url(#talkifyGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        </svg>
                        <span> <span className=" font-semibold">File Sharing:</span> Share images, videos, and documents with ease.</span>
                    </li>

                    <li className="flex items-center gap-3">
                        <svg width="28" height="auto" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M4 6h16M4 12h8m-8 6h16"
                            stroke="url(#talkifyGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        </svg>
                        <span> <span className="font-semibold">Express Yourself:</span>  Emojis, voice & stickers in one tap.</span>
                    </li>
                    </ul>
                </div>
            </div>


            {/* Divider */}
            <Divider
              orientation="vertical"
              flexItem
              sx={{
                background: "linear-gradient(to bottom, #FF005C, #47B5FF)",
                width: "3px"
              }}
            />

            {/* Right Card (Carousel) */}
            <Box
                sx={{
                    flex: 1,
                    p: 5,
                    backgroundColor: "#F8FAFF",
                    position: "relative"
                }}
            >
                <Fade in timeout={600}>
                    <Box>
                    {/* Glowing Image */}
                    <Box
                        component="img"
                        src={carouselItems[activeIndex].image}
                        alt={carouselItems[activeIndex].title}
                        sx={{
                        width: "100%",
                        height: 300,
                        objectFit: "cover",
                        borderRadius: 2,
                        mb: 2,
                        border: "2px solid #47B5FF",
                        boxShadow: `
                            0 4px 6px rgba(0, 0, 0, 0.1),
                            0 0 12px 2px rgba(71, 181, 255, 0.3)
                        `
                        }}
                    />

                    {/* Title */}
                    <Typography
                        variant="h5"
                        fontWeight="bold"
                        color="#FF005C"
                        textAlign="center"
                    >
                        {carouselItems[activeIndex].title}
                    </Typography>

                    {/* Description */}
                    <Typography
                        variant="body1"
                        textAlign="center"
                        sx={{ color: "#666" }}
                    >
                        {carouselItems[activeIndex].description}
                    </Typography>
                    </Box>
                </Fade>

                {/* Navigation Buttons */}
                <Grid container justifyContent="space-between" sx={{ mt: 3 }}>
                    <IconButton
                            onClick={handlePrev}
                            sx={{
                            backgroundColor: "#47B5FF",
                            color: "#fff",
                            width: 40,
                            height: 40,
                            "&:hover": {
                                backgroundColor: "#60c3ff"
                            },
                            borderRadius: "50%",
                            boxShadow: `
                                0 2px 4px rgba(0, 0, 0, 0.2),
                                0 0 6px 2px rgba(71, 181, 255, 0.4)
                            `
                            }}
                    >
                        <ArrowBackIos fontSize="small" />
                    </IconButton>

                        <IconButton
                            onClick={handleNext}
                            sx={{
                            backgroundColor: "#47B5FF",
                            color: "#fff",
                            width: 40,
                            height: 40,
                            "&:hover": {
                                backgroundColor: "#60c3ff"
                            },
                            borderRadius: "50%",
                            boxShadow: `
                                0 2px 4px rgba(0, 0, 0, 0.2),
                                0 0 6px 2px rgba(71, 181, 255, 0.4)
                            `
                            }}
                        >
                            <ArrowForwardIos fontSize="small" />
                        </IconButton>
                    </Grid>

                </Box>
          </Paper>
        </Container>
      </Box>
    </HomeLayout>
  );
};

export default AboutUs;
