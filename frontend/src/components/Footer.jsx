import React from "react";
import { FaEnvelope,FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-white py-16 px-6">
        <div className="max-w-6xl mx-auto ">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 text-center sm:text-start">
            
            {/* Logo */}
                <div className="space-y-4">
                    <div className="text-3xl font-extrabold tracking-wide">
                    <span className="text-[#FF005C]">Talk</span>
                    <span className="text-[#47B5FF]">ify</span>
                    </div>
                    <p className="text-sm text-gray-400 max-w-64 mx-auto sm:mx-0">
                    Real-time messaging, group calls, and seamless communication – all in one place.
                    </p>
                </div>

                {/* Company */}
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Organization</h3>
                    <div className="h-0.5 bg-gray-600 my-1"
                        style={{
                            backgroundImage: "linear-gradient(to right, #FF005C, #47B5FF)",
                          }}
                    ></div>
                    <ul className="space-y-1 text-sm text-gray-400">
                    <li>About</li>
                    <li>Careers</li>
                    <li>Blog</li>
                    </ul>
                </div>

                {/* Features */}
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Features</h3>
                    <div className="h-0.5 bg-gray-600 my-1"
                        style={{
                            backgroundImage: "linear-gradient(to right, #FF005C, #47B5FF)",
                        }}
                    ></div>
                    <ul className="space-y-1 text-sm text-gray-400">
                        <li>1-on-1 Chat</li>
                        <li>Group Messaging</li>
                        <li>Emoji & File Sharing</li>
                        <li>Voice & Video Calls</li>
                    </ul>
                </div>

                {/* Support */}
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold">Support</h3>
                    <div className="h-0.5 bg-gray-600 my-1"
                        style={{
                            backgroundImage: "linear-gradient(to right, #FF005C, #47B5FF)",
                        }}
                    ></div>
                    <ul className="space-y-1 text-sm text-gray-400">
                    <li>Help Center</li>
                    <li>Privacy Policy</li>
                    <li>Terms of Service</li>
                    </ul>
                </div>

            </div>
            <div className="h-px bg-gray-400 my-10"></div>

            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
                <div>© {new Date().getFullYear()} Talkify. All rights reserved.</div>

                <div className="flex gap-6 mt-6">
                    <FaGithub className="w-6 h-6 text-white hover:text-[#FF005C] hover:cursor-pointer"/>
                    <FaXTwitter className="w-6 h-6 text-white hover:text-[#47B5FF] hover:cursor-pointer" />
                    <FaLinkedin className="w-6 h-6 text-white hover:text-[#FF005C] hover:cursor-pointer" />
                    <FaEnvelope className="w-6 h-6 text-white hover:text-[#47B5FF] hover:cursor-pointer" />
                </div>

                <div className="flex space-x-4">
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Terms</a>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
