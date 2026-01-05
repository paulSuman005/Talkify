import { Call, CheckCircle, Group, Message, NotificationsActive,Security, Share, TouchApp, Videocam } from "@mui/icons-material";
import { Box, Card, CardContent, CardMedia, Container, Fade,Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";

import featureLogo from '../assets/featuresLogo.png';
import HomeLayout from "../Layout/HomeLayout";

// Sample features data
const features = [
    {
        title: "Real-Time Messaging",
        description:
            "Instantly connect with friends, family, or teams. Messages sync across devices in real-time for seamless communication.",
        color: "#47B5FF",
        icon: <Message sx={{ fontSize: 40 }} />,
        image: "https://source.unsplash.com/800x500/?chat,communication"
    },
    {
        title: "Group Chats with Admin Controls",
        description:
            "Create groups, assign admins, and manage members. Admins can add or remove users, keeping the chat organized.",
        color: "#FF8C42",
        icon: <Group sx={{ fontSize: 40 }} />,
        image: "https://source.unsplash.com/800x500/?teamwork,collaboration"
    },
    {
        title: "Voice & Video Calling (UPCOMMING)",
        description:
            "High-quality voice and video calls with end-to-end clarity. Perfect for personal, business, or team collaboration.",
        color: "#FF005C",
        icon: <Call sx={{ fontSize: 40 }} />,
        image: "https://source.unsplash.com/800x500/?videocall,call"
    },
    {
        title: "File & Media Sharing",
        description:
            "Share images, documents, and videos with ease. Talkify supports multiple file formats for better collaboration.",
        color: "#15F5BA",
        icon: <Share sx={{ fontSize: 40 }} />,
        image: "https://source.unsplash.com/800x500/?file,upload"
    },
    {
        title: "Message Status & Read Receipts",
        description:
            "Know when your message is delivered and read with our intuitive tick system—just like WhatsApp.",
        color: "#836FFF",
        icon: <CheckCircle sx={{ fontSize: 40 }} />,
        image: "https://source.unsplash.com/800x500/?message,delivery"
    },
    {
        title: "Joinable Rooms (UPCOMMING)",
        description:
            "Generate and share invite links for group video chats—no need to add everyone manually.",
        color: "#AEE2FF",
        icon: <Videocam sx={{ fontSize: 40 }} />,
        image: "https://source.unsplash.com/800x500/?videocall,rooms"
    },
    {
        title: "Easy to Connect & User-Friendly UI",
        description:
          "Talkify is designed for simplicity and speed. Effortlessly navigate chats, make calls, and connect with anyone—no learning curve required.",
        color: "#d500f9",
        icon: <TouchApp sx={{ fontSize: 40 }} />,
        image: "https://source.unsplash.com/800x500/?userinterface,usability"
    },
    {
        title: "End-to-End Encryption",
        description:
          "Your privacy matters. All your messages, calls, and media are secured with end-to-end encryption—ensuring only you and your recipient can access them.",
        color: "#90a4ae",
        icon: <Security sx={{ fontSize: 40}} />,
        image: "https://source.unsplash.com/800x500/?privacy,security"
    },
    {
        title: "Smart Notifications & Mute Options (UPCOMMING)",
        description:
          "Stay updated with real-time alerts while maintaining focus. Mute noisy chats and manage notifications your way with Talkify’s smart controls.",
        color: "#4db6ac",
        icon: <NotificationsActive sx={{ fontSize: 40 }} />,
        image: "https://source.unsplash.com/800x500/?notifications,chat"
    }
];

const FeaturePage = () => {
  return (
    <HomeLayout>
      <div
        className="min-h-screen flex flex-col items-center justify-center p-6 transition-colors duration-300"
        style={{
          background:
            "linear-gradient(135deg, #FF80A4 0%, #AEE2FF 40%, #AEE2FF 50%, #FF80A4 100%)"
        }}
      >
        {/* Banner Section */}
        <div
          className="rounded-2xl min-h-[62vh] md:min-h-[70vh] shadow-2xl w-full max-w-6xl flex flex-col md:flex-row items-center justify-between overflow-hidden mt-16 md:mt-8 p-8"
          style={{
            background: "linear-gradient(135deg,#ffebee ,  #b3e5fc)"
          }}
        >
          <div className="text-center md:text-left space-y-6 max-w-xl">
            <h1 className="text-4xl md:text-5xl font-bold text-[#211951] drop-shadow">
              Meet <span className="text-[#0f0f0f]">Talkify</span> Features
            </h1>
            <p className="text-[#2A363B] text-lg">
              Discover what makes Talkify your favorite place to stay connected — anytime, anywhere.
            </p>
          </div>

          <img
            src={featureLogo}
            alt="Messaging Cartoon"
            className="w-[300px] md:w-[400px] mt-10 md:mt-0 bg-blend-multiply"
          />
        </div>

        {/* Features Section */}
        <Container sx={{ py: 10 }}>
            <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                py: { xs: 3, md: 6 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
            >
                {/* Wrapping the Grid in a Box to center it */}
                <Box sx={{ maxWidth: "1200px", width: "100%", px: 2 }}>
                    <Grid container spacing={6} justifyContent="center">
                    {features.map((feature, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            {/* Motion Effect Added Here */}
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    x: index % 3 === 0 ? -100 : index % 3 === 2 ? 100 : 0,
                                    y: index % 3 === 1 ? 100 : 0,
                                  }}
                                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                                  transition={{ duration: 0.7, ease: "easeOut" }}
                                  viewport={{ once: false, amount: 0.3 }}
                            >
                                <Fade in timeout={700 + index * 200}>
                                    <Card
                                    sx={{
                                        height: "20rem",
                                        p: 2,
                                        backgroundColor: "#fff",
                                        position: "relative",
                                        borderRadius: 5,
                                        overflow: "hidden",
                                        boxShadow:
                                        "0 4px 8px rgba(0,0,0,0.05), 0 0 10px rgba(0, 123, 255, 0.1)",
                                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        maxWidth: 340,
                                        borderBottom: `6px solid ${feature.color}`,
                                        "&:hover": {
                                        transform: "scale(1.05)",
                                        boxShadow:
                                            "0 10px 20px rgba(0,0,0,0.1), 0 0 20px rgba(0, 123, 255, 0.15)",
                                        },
                                    }}
                                    >
                                    <CardContent sx={{ textAlign: "center" }}>
                                        <Box
                                        sx={{
                                            width: 80,
                                            height: 80,
                                            borderRadius: "50%",
                                            backgroundColor: feature.color,
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            margin: "0 auto 20px auto",
                                            boxShadow: "0 0 15px rgba(0,0,0,0.1)",
                                        }}
                                        >
                                        {feature.icon}
                                        </Box>
                                        <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                        gutterBottom
                                        color={feature.color}
                                        >
                                        {feature.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#555" }}>
                                        {feature.description}
                                        </Typography>
                                    </CardContent>
                                    </Card>
                                </Fade>
                            </motion.div>
                        </Grid>
                    ))}
                    </Grid>
                </Box>
            </Box>
        </Container>
      </div>
    </HomeLayout>
  );
};

export default FeaturePage;
