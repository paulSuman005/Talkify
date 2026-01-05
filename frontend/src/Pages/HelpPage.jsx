import BugReportIcon from "@mui/icons-material/BugReport";
import BuildIcon from "@mui/icons-material/Build";
import ChatIcon from "@mui/icons-material/Chat";
import EmailIcon from "@mui/icons-material/Email";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import GroupsIcon from "@mui/icons-material/Groups";
import PersonIcon from "@mui/icons-material/Person";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import SecurityIcon from "@mui/icons-material/Security";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Divider,
  Grid,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect,useState } from "react";
import { Link } from "react-router-dom";

import HomeLayout from "../Layout/HomeLayout";



const faqsData = [
  {
    id: "getting-started",
    icon: <RocketLaunchIcon className="text-[#47B5FF] mr-2" />,
    title: "Getting Started",
    faqs: [
      {
        q: "How do I sign up on Talkify?",
        a: "Click 'Sign Up', verify your email, complete your profile, and you're in!",
      },
      {
        q: "Is Talkify free?",
        a: "Yes, Talkify is completely free to use with no hidden costs.",
      },
    ],
  },
  {
    id: "account-&-profile",
    icon: <PersonIcon className="text-[#47B5FF] mr-2" />,
    title: "Account & Profile",
    faqs: [
      {
        q: "How do I update my profile?",
        a: "Go to your profile, click 'Edit', and update your photo and username.",
      },
      {
        q: "I forgot my password!",
        a: "Click 'Forgot Password' on the login screen to reset it.",
      },
    ],
  },
  {
    id: "messaging-&-media",
    icon: <ChatIcon className="text-[#47B5FF] mr-2" />,
    title: "Messaging & Media",
    faqs: [
      {
        q: "Can I send files and voice notes?",
        a: "Yes! Use the attachment icon in chat to send any media or voice message.",
      },
      {
        q: "Do messages sync across devices?",
        a: "Absolutely. Your chats follow you wherever you log in.",
      },
    ],
  },
  {
    id: "group-&-video-chat",
    icon: <GroupsIcon className="text-[#47B5FF] mr-2" />,
    title: "Group & Video Chat",
    faqs: [
      {
        q: "How do I create a group?",
        a: "Click 'New Group', choose members, set a name and image, and you're done!",
      },
      {
        q: "Can I host group video calls?",
        a: "Yes! Share joinable links and host private or group video chats anytime.",
      },
    ],
  },
  {
    id: "privacy-&-security",
    icon: <SecurityIcon className="text-[#47B5FF] mr-2" />,
    title: "Privacy & Security",
    faqs: [
      {
        q: "Is Talkify secure?",
        a: "Yes. Your data is protected, and end-to-end encryption is coming soon.",
      },
      {
        q: "How do I block or report users?",
        a: "Visit their profile → More Options → Block or Report.",
      },
    ],
  },
  {
    id: "troubleshooting",
    icon: <BuildIcon className="text-[#47B5FF] mr-2" />,
    title: "Troubleshooting",
    faqs: [
      {
        q: "I'm not getting notifications.",
        a: "Check your device settings and allow notifications for Talkify.",
      },
      {
        q: "Something broke!",
        a: "Try refreshing or logging out. Still stuck? Scroll below to contact us!",
      },
    ],
  },
];

const HelpPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  // Filter FAQs based on the search query
  const filteredFaqsData = faqsData.map((section) => ({
    ...section,
    faqs: section.faqs.filter((faq) =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  }));

  // Function to highlight matched text
  const highlightMatchedText = (text) => {
    if (!searchQuery) return text;
    const regex = new RegExp(`(${searchQuery})`, "gi");
    return text.split(regex).map((part, idx) =>
      part.toLowerCase() === searchQuery.toLowerCase() ? (
        <span key={idx} style={{ backgroundColor: "#FF80A4" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  // Scroll to the top of the page
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Show or hide "scroll to top" button
  const handleScroll = () => {
    if (window.scrollY > 300) {
      setShowScrollToTop(true);
    } else {
      setShowScrollToTop(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <HomeLayout>
      <Container maxWidth="lg" className="py-16 text-[#2A2A2A]">
        <div className="text-center mb-12">
          <Typography variant="h3" className="font-bold text-[#FF005C]">
            Need Help?
          </Typography>
          <Typography className="text-lg text-gray-600 mt-2">
            Welcome to the Talkify Help Center — your go-to guide for everything!
          </Typography>
        </div>

        {/* Search Bar */}
        <Box className="mb-8">
          <TextField
            label="Search FAQs"
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="rounded-full"
            style={{ transition: "all 0.3s ease" }}
          />
        </Box>

        {/* Sidebar with links to FAQ sections */}
        <Grid container spacing={2} className="mb-10">
          {faqsData.map((item, idx) => (
            <Grid item xs={6} sm={4} md={2} key={idx}>
              <a
                href={`#${item.id}`}
                className="text-[#211951] hover:text-[#47B5FF] text-sm font-medium flex justify-center items-center transition duration-200 ease-in-out hover:underline"
              >
                {item.title}
              </a>
            </Grid>
          ))}
        </Grid>

        {/* Render filtered FAQ sections */}
        {filteredFaqsData.map(({ id, title, icon, faqs }) => (
          <Box id={id} key={id} className="mb-12">
            {faqs.length > 0 && (
              <Typography
                variant="h5"
                className="text-[#FF005C] font-bold mb-3 flex items-center text-xl"
              >
                {icon}
                {title}
              </Typography>
            )}
            <Paper elevation={3} className="rounded-2xl overflow-hidden">
              {faqs.map((faq, idx) => (
                <Accordion
                  key={idx}
                  disableGutters
                  className="transition-all duration-300 ease-in-out"
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    className="bg-[#F0F3FF] hover:bg-[#E2EDFF] transition duration-200 ease-in-out"
                  >
                    <Typography className="font-semibold text-[#211951]">
                      {highlightMatchedText(faq.q)}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails className="bg-white">
                    <Typography variant="body2" className="text-gray-700">
                      {highlightMatchedText(faq.a)}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Paper>
          </Box>
        ))}

        <Divider className="my-12" />

        {/* Support Section */}
        <Box className="text-center bg-white p-8 rounded-2xl shadow-lg">
          <Typography
            variant="h5"
            className="text-[#211951] font-bold mb-3 flex justify-center items-center text-xl"
          >
            <SupportAgentIcon className="mr-2 text-[#47B5FF]" />
            Still Need Help?
          </Typography>
          <Typography className="text-gray-700 mb-6 text-sm">
            Our support team is available 24/7 and always happy to help.
          </Typography>
          <Box className="space-y-2 text-[#211951] text-sm">
            <p className="flex items-center justify-center">
              <EmailIcon className="mr-2 text-[#47B5FF]" />
              Email us at:
              <a
                href="mailto:support@talkify.app"
                className="text-[#47B5FF] font-semibold ml-1 hover:underline"
              >
                support@talkify.app
              </a>
            </p>
            <p className="flex items-center justify-center">
              <ChatIcon className="mr-2 text-[#47B5FF]" />
              Live Chat: Available at bottom-right on any page
            </p>
            <p className="flex items-center justify-center">
              <BugReportIcon className="mr-2 text-[#47B5FF]" />
              <Link
                to="/report"
                className="text-[#47B5FF] font-semibold hover:underline"
              >
                Report an issue
              </Link>
            </p>
          </Box>
        </Box>

        {/* Scroll to Top Button */}
        {showScrollToTop && (
          <Box
            onClick={scrollToTop}
            className="fixed bottom-10 right-10 bg-[#47B5FF] text-white rounded-full p-3 cursor-pointer transition duration-200 ease-in-out hover:bg-[#1363DF]"
          >
            ↑
          </Box>
        )}
      </Container>
    </HomeLayout>
  );
};

export default HelpPage;
