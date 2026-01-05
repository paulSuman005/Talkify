import CloseIcon from "@mui/icons-material/Close";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { Box, IconButton, Link as MuiLink, Modal } from "@mui/material";
import { useState } from "react";

import VoiceMessagePlayer from "./VoiceMessagePlayer";

export default function MessageMedia({ media, hasText }) {
  const [open, setOpen] = useState(false);

  if (!media) return null;

  const { type, url, duration } = media;

  switch (type) {
    case "image":
      return (
        <>
          <Box sx={{ position: "relative", mb: hasText ? 0.5 : 0 }}>
            <Box
              component="img"
              src={url}
              alt="Image"
              onClick={() => setOpen(true)}
              sx={{
                maxWidth: { xs: 180, sm: 220, md: 250 },
                maxHeight: { xs: 180, sm: 220, md: 250 },
                borderRadius: 2,
                objectFit: "cover",
                cursor: "pointer",
                transition: "transform 0.2s ease-in-out",
                "&:hover": { transform: "scale(1.02)" },
              }}
            />
          </Box>

          <Modal open={open} onClose={() => setOpen(false)}>
            <Box
              sx={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                bgcolor: "rgba(0,0,0,0.9)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1300,
              }}
            >
              {/* Close Icon */}
              <IconButton
                onClick={() => setOpen(false)}
                sx={{
                  position: "absolute",
                  top: 20,
                  right: 20,
                  color: "white",
                  backgroundColor: "rgba(0,0,0,0.5)",
                  "&:hover": {
                    backgroundColor: "rgba(0,0,0,0.7)",
                  },
                }}
              >
                <CloseIcon />
              </IconButton>

              <Box
                component="img"
                src={url}
                alt="Full View"
                sx={{
                  maxHeight: "90%",
                  maxWidth: "90%",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  cursor: "default",
                  boxShadow: 3,
                  borderRadius: 2,
                }}
              />
            </Box>
          </Modal>
        </>
      );

    case "video":
      return (
        <Box sx={{ position: "relative", mb: hasText ? 0.5 : 0 }}>
          <video
            controls
            style={{
              width: "100%",
              borderRadius: "10px",
              maxHeight: 240,
            }}
          >
            <source src={url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </Box>
      );

    case "audio":
      return <VoiceMessagePlayer url={url} duration={duration} />;

    case "file":
      return (
        <Box sx={{ display: "flex", alignItems: "center", mb: hasText ? 0.5 : 0 }}>
          <IconButton disabled>
            {url.endsWith(".pdf") ? <PictureAsPdfIcon color="error" /> : <InsertDriveFileIcon />}
          </IconButton>
          <MuiLink
            href={url}
            target="_blank"
            rel="noopener"
            sx={{ ml: 1, fontSize: { xs: "0.8rem", sm: "1rem" } }}
          >
            Download File
          </MuiLink>
        </Box>
      );

    default:
      return null;
  }
}
