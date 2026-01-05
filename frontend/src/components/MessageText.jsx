import { Typography } from "@mui/material";

export default function MessageText({ text }) {
  return (
    <Typography
      variant="body2"
      sx={{ wordBreak: "break-word", fontSize: { xs: "0.8rem", sm: "0.9rem" } }}
    >
      {text}
    </Typography>
  );
}
