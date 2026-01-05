import { Box, keyframes } from "@mui/material";

const dotBounce = keyframes`
  0%, 100% { transform: translateY(0); opacity: 0.8; }
  50% { transform: translateY(-5px); opacity: 1; }
`;

const TypingIndicator = () => {
  return (
    <Box
      sx={{
        width: 50,
        height: 30,
        borderRadius: "12px 12px 12px 0px",
        border: "3px solid transparent",
        backgroundImage: `linear-gradient(white, white), linear-gradient(90deg, #FF005C, #47B5FF)`,
        backgroundOrigin: "border-box",
        backgroundClip: "padding-box, border-box",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      <Dot delay="0s" color="#FF005C" />
      <Dot delay="0.2s" color="#47B5FF" />
      <Dot delay="0.4s" color="#FF005C" />
    </Box>
  );
};

const Dot = ({ delay, color }) => {
  return (
    <Box
      sx={{
        width: 7,
        height: 7,
        borderRadius: "50%",
        bgcolor: color,
        mx: 0.4,
        animation: `${dotBounce} 1.5s infinite ease-in-out`,
        animationDelay: delay,
      }}
    />
  );
};

export default TypingIndicator;
