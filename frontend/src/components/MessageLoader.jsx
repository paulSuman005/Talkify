import { Box, Skeleton } from "@mui/material";

export default function MessageLoader() {
  return (
    <Box sx={{ px: 2, pt: 1 }}>
      {[...Array(10)].map((_, i) => (
        <Box
          key={i}
          sx={{
            display: "flex",
            justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
            mb: 1.5,
          }}
        >
          <Skeleton
            variant="rectangular"
            animation="wave"
            sx={{
              width: `${40 + Math.random() * 30}%`,
              height: 40,
              borderRadius: 2,
              bgcolor: "#d0d0d0",
            }}
          />
        </Box>
      ))}
    </Box>
  );
}
