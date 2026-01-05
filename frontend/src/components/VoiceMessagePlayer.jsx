import { Pause, PlayArrow } from "@mui/icons-material";
import { Avatar, Box, CircularProgress, Slider, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";

export default function VoiceMessagePlayer({ url }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => setProgress(audio.currentTime);
    const onLoadedMetadata = () => {
      setDuration(audio.duration);
      setLoading(false);
    };
    const onEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      if (audio) audio.currentTime = 0;
    };
    const onWaiting = () => setLoading(true);
    const onPlaying = () => setLoading(false);

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("playing", onPlaying);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("playing", onPlaying);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (_, value) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = value;
    setProgress(value);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <Box
      sx={{
        position: 'relative',
        display: "flex",
        alignItems: "center",
        width: "100%",
        flexWrap: { xs: "wrap", sm: "nowrap" },
        boxSizing: 'border-box',
      }}
    >
      <Avatar sx={{ width: { xs: 35, md: 40 }, height: { xs: 35, md: 40 }, marginRight: "1rem" }}>U</Avatar>

      <Box sx={{ flexGrow: 1, minWidth: { xs: 180, sm: 250 }, display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box onClick={togglePlay} sx={{ ml: "0.1rem" }}>
          {loading ? <CircularProgress size={24} color="inherit" /> : isPlaying ? <Pause /> : <PlayArrow />}
        </Box>
        <Slider
          value={progress}
          min={0}
          max={duration}
          onChange={handleSeek}
          size="small"
          sx={{
            color: "#ff5252",
            "& .MuiSlider-thumb": {
              width: { xs: 10, md: 14 },
              height: { xs: 10, md: 14 },
              backgroundColor: "#ff5252",
              border: "2px solid white",
              transition: "0.3s",
              "&:hover": {
                width: { xs: 12, sm: 14, md: 16 },
                height: { xs: 12, sm: 14, md: 16 },
              }
            },
            "& .MuiSlider-track": { height: { xs: 3, sm: 4 } },
            "& .MuiSlider-rail": { height: { xs: 3, sm: 4 }, backgroundColor: "#e0e0e0" }
          }}
        />
      </Box>

      {/* Timestamps aligned in a single responsive row */}
      <Box
        sx={{
          position: "absolute",
          bottom: -22,
          left: { xs: "4.8rem", sm: "5.4rem" },
          display: "flex",
          gap: "0.2rem",
        }}
      >
        <Typography
          variant="caption"
          sx={{
            fontSize: "0.65rem",
            color: "#ffffff",
            opacity: 0.8,
            textTransform: "lowercase"
          }}
        >
          {formatTime(progress)}
        </Typography>

        <Typography
          variant="caption"
          sx={{
            fontSize: "0.65rem",
            color: "#ffffff",
            opacity: 0.8
          }}
        >
          /
        </Typography>

        <Typography
          variant="caption"
          sx={{
            fontSize: "0.65rem",
            color: "#ffffff",
            opacity: 0.8,
            textTransform: "lowercase"
          }}
        >
          {formatTime(duration)}
        </Typography>
      </Box>

      <audio ref={audioRef} src={url} preload="metadata" />
    </Box>
  );
}
