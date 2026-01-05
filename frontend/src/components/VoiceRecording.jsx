import { Box, IconButton, Typography, useMediaQuery, useTheme } from "@mui/material";
import {
  Mic,
  Pause,
  Play,
  Send,
  Square,
  Trash2
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useSocketContext } from "../Context/SocketContext";
import { addTempMessage, sendMessage } from "../Redux/Slices/chatSlice";

export default function VoiceRecording({ isRecording, setIsRecording, onSend, setIsSendVoice }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const dispatch = useDispatch();
  const chatId = useSelector((state) => state.chat.selectedChat._id);
  const friendId = useSelector((state) => state.chat.selectedFriend._id);
  const userId = useSelector((state) => state.auth.data._id);
  const { socket } = useSocketContext();

  const [isPauseRecording, setIsPauseRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [progress, setProgress] = useState(0);
  const [recordedWaveform, setRecordedWaveform] = useState([]);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const waveformDataRef = useRef([]);

  const formatTime = (t) =>
    `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;

  const drawLiveWaveform = (stream) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = 40;

    audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    analyserRef.current = audioContextRef.current.createAnalyser();
    analyserRef.current.fftSize = 512;
    analyserRef.current.smoothingTimeConstant = 0.3;

    sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
    sourceRef.current.connect(analyserRef.current);

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    waveformDataRef.current = [];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      analyserRef.current.getByteFrequencyData(dataArray);

      let sum = 0;
      const startIdx = 2;
      const endIdx = 40;
      for (let i = startIdx; i < endIdx; i++) {
        sum += dataArray[i];
      }
      const avgVolume = sum / (endIdx - startIdx);
      const normalizedVolume = Math.min(1, avgVolume / 180);

      waveformDataRef.current.push(normalizedVolume);

      const centerX = canvas.width / 2;
      const numBars = 10;
      const barWidth = 2;
      const gap = 3;

      for (let i = 0; i < numBars; i++) {
        const offset = (i - Math.floor(numBars / 2)) * (barWidth + gap);
        const h = Math.max(6, normalizedVolume * canvas.height);

        ctx.fillStyle = "#FF005C";
        ctx.fillRect(
          centerX + offset,
          (canvas.height - h) / 2,
          barWidth,
          h
        );
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
  };

  const drawPlaybackWaveform = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = 40;

    const bars = recordedWaveform.length;
    const barWidth = canvas.width / bars;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < bars; i++) {
      const amplitude = recordedWaveform[i];
      const h = Math.max(6, amplitude * canvas.height * 0.95);

      ctx.fillStyle = i / bars < progress ? "#FF005C" : "#a3a8ad";
      ctx.fillRect(
        i * barWidth,
        (canvas.height - h) / 2,
        barWidth,
        h
      );
    }

    const cursorX = progress * canvas.width;
    ctx.beginPath();
    ctx.arc(cursorX, canvas.height / 2, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#00d856";
    ctx.fill();
  };

  const handleSendVoiceMessage = async (
    audioBlob,
    audioDuration,
    audioWaveform
  ) => {
    console.log('sending voice message...')
    if (!audioBlob) return;

    const formData = new FormData();

    const audioFile = new File([audioBlob], "voice-message.webm", {
      type: audioBlob.type || "audio/webm",
    });

    // ONLY voice message
    formData.append("media", audioFile);
    formData.append("waveform", JSON.stringify(audioWaveform));

    const tempId = `temp-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 10)}`;

    const now = new Date().toISOString();

    // TEMP MESSAGE (VOICE ONLY)
    const tempMessage = {
      _id: tempId,
      tempId,
      chat: chatId,
      sender: { _id: userId },
      createdAt: now,
      isTemp: true,
      media: {
        type: "audio",
        url: URL.createObjectURL(audioBlob),
        duration: audioDuration,
        waveform: audioWaveform,
      },
    };

    dispatch(addTempMessage(tempMessage));

    setTimeout(() => {
      socket.emit('stop-recording', { chatId, friendId })
    }, 1000);

    try {
      const res = await dispatch(sendMessage({ chatId, data: formData, tempId }));

      console.log("response : ", res);

      socket.emit("newMessage", res.payload);
    } catch (err) {
      console.error("Voice message send failed:", err);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];
      waveformDataRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size) chunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        setRecordedWaveform([...waveformDataRef.current]);
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      drawLiveWaveform(stream);

      timerRef.current = setInterval(() => setTime((t) => t + 1), 1000);

      socket.emit('start-recording', { chatId, friendId })
    } catch (error) {
      console.error("Error accessing microphone:", error);
      alert("Could not access microphone. Please check permissions.");
      setIsRecording(false);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    isPlaying ? audioRef.current.pause() : audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const handleWaveformClick = (e) => {
    if (!audioRef.current || !recordedWaveform.length) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;

    const newProgress = Math.max(0, Math.min(1, clickX / canvas.width));

    // Check if duration is valid before setting currentTime
    if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
      audioRef.current.currentTime = newProgress * audioRef.current.duration;
      setProgress(newProgress);
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.pause();
      setIsPauseRecording(true);
      clearInterval(timerRef.current);
      cancelAnimationFrame(animRef.current);

      // Request data to ensure we have chunks
      mediaRecorderRef.current.requestData();

      // Wait a moment for data to be available
      setTimeout(() => {
        const tempBlob = new Blob(chunksRef.current, { type: "audio/webm" });
        const tempUrl = URL.createObjectURL(tempBlob);
        setAudioUrl(tempUrl);
        setRecordedWaveform([...waveformDataRef.current]);

        if (audioRef.current) {
          audioRef.current.src = tempUrl;
          audioRef.current.load();
          setIsPlaying(false);
        }
      }, 100);

      setTimeout(() => {
        socket.emit('stop-recording', { chatId, friendId })
      }, 1000);
    }
  };

  const resumeRecording = async () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "paused") {
      mediaRecorderRef.current.resume();
      setIsPauseRecording(false);

      timerRef.current = setInterval(() => setTime((t) => t + 1), 1000);

      if (audioContextRef.current && sourceRef.current && analyserRef.current) {
        const draw = () => {
          const canvas = canvasRef.current;
          if (!canvas) return;
          const ctx = canvas.getContext("2d");
          canvas.width = canvas.offsetWidth;
          canvas.height = 40;

          const bufferLength = analyserRef.current.frequencyBinCount;
          const dataArray = new Uint8Array(bufferLength);

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          analyserRef.current.getByteFrequencyData(dataArray);

          let sum = 0;
          const startIdx = 2;
          const endIdx = 40;
          for (let i = startIdx; i < endIdx; i++) sum += dataArray[i];
          const avgVolume = sum / (endIdx - startIdx);
          const normalizedVolume = Math.min(1, avgVolume / 180);

          waveformDataRef.current.push(normalizedVolume);

          const centerX = canvas.width / 2;
          const numBars = 10;
          const barWidth = 2;
          const gap = 3;

          for (let i = 0; i < numBars; i++) {
            const offset = (i - Math.floor(numBars / 2)) * (barWidth + gap);
            const h = Math.max(6, normalizedVolume * canvas.height);
            ctx.fillStyle = "#FF005C";
            ctx.fillRect(centerX + offset, (canvas.height - h) / 2, barWidth, h);
          }

          animRef.current = requestAnimationFrame(draw);
        };
        draw();
      }
    }

    socket.emit('start-recording', { chatId, friendId })
  };

  const finalizeRecording = () => {
    return new Promise((resolve) => {
      // If already processed → return immediately
      if (audioBlob && recordedWaveform.length) {
        return resolve({
          blob: audioBlob,
          waveform: recordedWaveform,
          duration: time,
          url: audioUrl,
        });
      }

      // If recorder exists and not stopped → stop & wait
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== "inactive"
      ) {
        mediaRecorderRef.current.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: "audio/webm" });
          const url = URL.createObjectURL(blob);

          const waveform = [...waveformDataRef.current];

          setAudioBlob(blob);
          setAudioUrl(url);
          setRecordedWaveform(waveform);

          resolve({
            blob,
            waveform,
            duration: time,
            url,
          });
        };

        mediaRecorderRef.current.stop();
      }
    });
  };


  useEffect(() => {
    if (isRecording) {
      startRecording();
    }
  }, []);

  useEffect(() => {
    const sendVoice = async () => {
      if (!onSend) return;

      setIsRecording(false);

      const { blob, waveform, duration } = await finalizeRecording();

      await handleSendVoiceMessage(blob, duration, waveform);

      handleDelete();
      setIsSendVoice(false);
    };

    sendVoice();
  }, [onSend]);


  useEffect(() => {
    if (!audioRef.current || !recordedWaveform.length) return;

    const update = () => {
      const p = audioRef.current.currentTime / audioRef.current.duration || 0;
      setProgress(p);
      drawPlaybackWaveform();
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audioRef.current.addEventListener("timeupdate", update);
    audioRef.current.addEventListener("ended", handleEnded);

    drawPlaybackWaveform();

    return () => {
      audioRef.current?.removeEventListener("timeupdate", update);
      audioRef.current?.removeEventListener("ended", handleEnded);
    };
  }, [audioUrl, progress, recordedWaveform]);

  const handleDelete = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }

    clearInterval(timerRef.current);
    cancelAnimationFrame(animRef.current);
    audioContextRef.current?.close();

    setAudioBlob(null);
    setAudioUrl(null);
    setTime(0);
    setProgress(0);
    setIsRecording(false);
    setIsPlaying(false);
    setIsPauseRecording(false);
    setRecordedWaveform([]);

    setTimeout(() => {
      socket.emit('stop-recording', { chatId, friendId })
    }, 1000)
  };



  return (
    <Box
      sx={{
        // display: "flex",
        // justifyContent: "center",
        // width: "100%",
        // bgcolor: "#f0f2f5",
        // py: "8px",
        width: "100%",
        maxWidth: "100%",
        minWidth: 0,
        flexShrink: 1,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: { xs: 0.5, sm: 1 },
          borderRadius: "20px",
          border: "1px solid #e9edef",
          transition: "all 0.3s",
          width: "100%",
          maxWidth: { sm: "400px" },
          marginLeft: "auto"
        }}
      >
        <IconButton
          onClick={handleDelete}
          sx={{
            color: "#FF005C",
            "&:hover": { opacity: 0.7, transform: "scale(1.05)" },
            transition: "all 0.2s",
            p: 0.5,
          }}
        >
          <Trash2 size={isMobile ? 17 : 18} />
        </IconButton>

        {isPauseRecording && audioUrl && (
          <IconButton
            onClick={togglePlay}
            sx={{
              color: "#FF005C",
              "&:hover": { opacity: 0.7, transform: "scale(1.05)" },
              transition: "all 0.2s",
              p: 0.5,
            }}
          >
            {isPlaying ? <Pause size={isMobile ? 19 : 20} /> : <Play size={isMobile ? 19 : 20} />}
          </IconButton>
        )}

        <Box
          component="canvas"
          ref={canvasRef}
          onClick={audioUrl ? handleWaveformClick : undefined}
          sx={{
            flex: 1,
            minWidth: 0,
            height: 40,
            transition: "all 0.3s",
            cursor: audioUrl ? "pointer" : "default",
          }}
        />

        <Typography
          variant="body2"
          sx={{
            color: "#54656f",
            minWidth: "45px",
            fontSize: { xs: "12px", sm: "14px" },
          }}
        >
          {formatTime(time)}
        </Typography>

        {isRecording && (
          <IconButton
            onClick={isPauseRecording ? resumeRecording : pauseRecording}
            sx={{
              color: "#FF005C",
              "&:hover": { opacity: 0.7, transform: "scale(1.05)" },
              transition: "all 0.2s",
              p: 0.5,
            }}
          >
            {isPauseRecording ? <Mic size={isMobile ? 19 : 20} /> : <Pause size={isMobile ? 19 : 20} />}
          </IconButton>
        )}

        {audioUrl && <audio ref={audioRef} src={audioUrl} />}
      </Box>
    </Box>
  );
}