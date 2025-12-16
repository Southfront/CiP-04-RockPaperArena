"use client";
import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Slider,
  Card,
  CardContent,
  Snackbar,
  Alert,
} from "@mui/material";
import { useRouter } from "next/navigation";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { useTournament } from "@/context";

export default function StartPage() {
  const [name, setName] = useState("");
  const [players, setPlayers] = useState<number>(4);
  const { startTournament, loading, error, clearError } = useTournament();
  const router = useRouter();

  const handleStart = async () => {
    if (!name) return;
    try {
      await startTournament(name, players);
      router.push("/match");
    } catch {
      // Error is handled by context
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        p: 2,
      }}
    >
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={clearError}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={clearError} severity="error" sx={{ width: "100%" }}>
          {error}
        </Alert>
      </Snackbar>

      <Card sx={{ maxWidth: 500, width: "100%", p: 2 }}>
        <CardContent>
          <Typography variant="h2" gutterBottom align="center" sx={{ mb: 4 }}>
            Rock Paper Arena
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <TextField
              label="Enter Your Name"
              variant="outlined"
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={{ "& .MuiInputBase-root": { fontSize: "1.2rem" } }}
            />

            <Box>
              <Typography gutterBottom>Number of Players: {players}</Typography>
              <Slider
                value={players}
                onChange={(_, val) => setPlayers(val as number)}
                min={2}
                max={10}
                step={1}
                marks
                valueLabelDisplay="auto"
              />
            </Box>

            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleStart}
              disabled={!name || loading}
              startIcon={<PlayArrowIcon />}
              fullWidth
              sx={{ py: 2, fontSize: "1.2rem" }}
            >
              {loading ? "Entering Arena..." : "Enter Arena"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
