import { Button, TextField } from "@mui/material";
import React from "react";

import HomeLayout from "../Layout/HomeLayout";

const ContactUsPage = () => {
  return (
    <HomeLayout>
      <div
        className="min-h-screen flex flex-col items-center justify-center p-6 gap-20"
        style={{
          background:
            "linear-gradient(135deg, #FF80A4 0%, #AEE2FF 40%, #AEE2FF 50%, #FF80A4 100%)",
        }}
      >
        <div
          className="rounded-2xl shadow-2xl w-full max-w-6xl flex flex-col md:flex-row overflow-hidden mt-16 md:mt-18"
          style={{ backgroundColor: "#ffffff" }}
        >
          {/* Left side - Contact info */}
          <div
            className="w-full md:w-1/2 p-10 flex flex-col justify-center items-center space-y-6"
            style={{ backgroundColor: "#f5f7fa" }}
          >
            <div className="relative p-1 smaller-than-330:w-[11rem] bg-black rounded-xl overflow-hidden hover:scale-105 transition duration-300 ease-in-out">
              <div className="absolute -inset-[10px] rounded-[1rem] bg-gradient-to-r from-[#FF005C] via-[#FF47AE] to-[#47B5FF] blur-[10px] opacity-100 animate-spinGlow z-0"></div>

              <div className="relative z-10 p-4 bg-black rounded-xl">
                <div className="text-5xl font-extrabold tracking-wide smaller-than-330:text-4xl text-center">
                  <span className="text-[#FF005C]">Talk</span>
                  <span className="text-[#47B5FF]">ify</span>
                </div>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-center text-[#0f0f0f]">
              Get in Touch with Us
            </h2>
            <p className="text-sm text-center px-4">
              We'd love to hear from you. Whether you have a question about features, pricing, or anything else — our team is ready to answer all your questions.
            </p>

            <div className="text-center space-y-1">
              <p className="font-semibold text-[#FF005C]">Email</p>
              <p>support@talkifyapp.com</p>
              <p className="font-semibold text-[#FF005C] mt-2">Phone</p>
              <p>+1 (234) 567-8901</p>
            </div>
          </div>

          {/* Right side - Contact form */}
          <div className="w-full md:w-1/2 p-10 flex flex-col justify-center space-y-5">
            <h2 className="text-2xl font-bold text-center text-[#FF005C]">Send Us a Message</h2>

            <TextField
              fullWidth
              label="Your Name"
              variant="outlined"
              sx={{
                "& label.Mui-focused": { color: "#FF005C" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#ccc" },
                  "&:hover fieldset": { borderColor: "#47B5FF" },
                  "&.Mui-focused fieldset": { borderColor: "#FF005C" },
                },
              }}
            />
            <TextField
              fullWidth
              label="Your Email"
              variant="outlined"
              sx={{
                "& label.Mui-focused": { color: "#FF005C" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#ccc" },
                  "&:hover fieldset": { borderColor: "#47B5FF" },
                  "&.Mui-focused fieldset": { borderColor: "#FF005C" },
                },
              }}
            />
            <TextField
              fullWidth
              label="Reason for contact"
              variant="outlined"
              sx={{
                "& label.Mui-focused": { color: "#FF005C" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#ccc" },
                  "&:hover fieldset": { borderColor: "#47B5FF" },
                  "&.Mui-focused fieldset": { borderColor: "#FF005C" },
                },
              }}
            />
            <TextField
              fullWidth
              label="Message"
              multiline
              rows={3}
              variant="outlined"
              sx={{
                "& label.Mui-focused": { color: "#FF005C" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#ccc" },
                  "&:hover fieldset": { borderColor: "#47B5FF" },
                  "&.Mui-focused fieldset": { borderColor: "#FF005C" },
                },
              }}
            />

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#FF005C",
                color: "#ffffff",
                textTransform: "none",
                py: 1.5,
                fontWeight: 600,
                borderRadius: "0.75rem",
                fontSize: "1rem",
                ":hover": {
                  backgroundColor: "#e60052",
                  boxShadow: "0 0 12px rgba(255, 0, 92, 0.5)",
                },
              }}
            >
              Send Message
            </Button>
          </div>
        </div>

        <div className="mb-12 max-w-5xl grid gap-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">📧 Email Us</h3>
              <ul className="grid gap-2 text-sm">
                <li><strong>Support:</strong> support@talkify.app</li>
                <li><strong>Media:</strong> media@talkify.app</li>
                <li><strong>Collaboration:</strong> collab@talkify.app</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">📞 Schedule a Call</h3>
              <p className="text-sm">Want to talk with us directly? Book a slot using the link below.</p>
              <a href="#" className="text-[#1363DF] underline mt-2 block">Book via Calendly</a>
            </div>
          </div> 
        

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">📱 Follow Us</h3>
              <ul className="flex gap-6 text-lg">
                <li><a href="#" className="hover:text-[#FF005C]">Instagram</a></li>
                <li><a href="#" className="hover:text-[#FF005C]">Twitter</a></li>
                <li><a href="#" className="hover:text-[#FF005C]">LinkedIn</a></li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">🐞 Bug or Suggestion?</h3>
              <p className="text-sm">Have an idea or found something broken?</p>
              <a href="#" className="text-[#1363DF] underline mt-2 block">Submit Feedback</a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">❓ Help Center</h3>
              <p className="text-sm">Browse FAQs or get self-help resources.</p>
              <a href="#" className="text-[#1363DF] underline mt-2 block">Go to Help Center</a>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">🌐 Join the Community</h3>
              <p className="text-sm">Join our Discord to chat with users and devs.</p>
              <a href="#" className="text-[#1363DF] underline mt-2 block">Join Discord</a>
            </div>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
};

export default ContactUsPage;


