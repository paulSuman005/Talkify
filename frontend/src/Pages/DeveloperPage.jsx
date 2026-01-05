import { Box, Button,Card, CardContent, Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React from "react";
import { FaCloudUploadAlt, FaComments, FaDatabase, FaGithub, FaNodeJs, FaReact, FaRocket,FaTools, FaUsers } from "react-icons/fa";

import HomeLayout from "../Layout/HomeLayout";

const techStack = [
  { name: "React", color: "#61DBFB", icon: <FaReact size={32} /> },
  { name: "Node.js", color: "#68A063", icon: <FaNodeJs size={32} /> },
  { name: "MongoDB", color: "#4DB33D", icon: <FaDatabase size={32} /> },
  { name: "Socket.IO", color: "#010101", icon: <FaComments size={32} /> },
  { name: "ImageKit", color: "#00BCD4", icon: <FaCloudUploadAlt size={32} /> }
];

const features = [
  { icon: <FaUsers size={28} />, title: "Team Collaboration", description: "Built by a passionate team of developers who value teamwork and communication." },
  { icon: <FaTools size={28} />, title: "Modern Tooling", description: "Utilizing latest tools and technologies for seamless integration and scalability." },
  { icon: <FaRocket size={28} />, title: "Performance Focused", description: "Optimized for speed, reliability, and smooth user experiences." }
];

export default function DevelopersPage() {
  return (
    <HomeLayout>
      <div className="min-h-screen bg-gradient-to-tr from-[#FF80A4] via-[#AEE2FF] to-[#FF80A4] px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Developers Behind <span className="text-[#FF005C]">Talkify</span>
          </Typography>
          <Typography variant="h6">
            Driving innovation through modern technology and seamless collaboration.
          </Typography>
        </motion.div>

        <Grid container spacing={4} justifyContent="center" className="mb-16">
          {techStack.map((tech, i) => (
            <Grid item xs={12} sm={6} md={4} key={tech.name}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              >
                <Card sx={{ borderRadius: 4, backgroundColor: tech.color, color: "white" }}>
                  <CardContent className="flex flex-col items-center gap-2">
                    {tech.icon}
                    <Typography variant="h6" fontWeight="bold">
                      {tech.name}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <Typography variant="h4" className="text-center mb-8 font-bold text-gray-800">
            Why Talkify Developers Stand Out
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {features.map((feat, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                >
                  <Card sx={{ borderRadius: 3, p: 2, textAlign: "center" }}>
                    <Box className="flex justify-center mb-2 text-[#47B5FF]">
                      {feat.icon}
                    </Box>
                    <Typography variant="h6" fontWeight="bold">
                      {feat.title}
                    </Typography>
                    <Typography variant="body2" className="text-gray-600 mt-1">
                      {feat.description}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button
            variant="contained"
            size="large"
            startIcon={<FaGithub size={22} />}
            href="https://github.com"
            target="_blank"
            sx={{
              backgroundColor: "#47B5FF",
              borderRadius: 999,
              px: 4,
              py: 1.5,
              fontWeight: "bold",
              fontSize: "1rem",
              textTransform: "none",
              '&:hover': {
                backgroundColor: "#1363DF",
              },
            }}
          >
            Contribute on GitHub
          </Button>
        </motion.div>
      </div>
    </HomeLayout>
  );
}