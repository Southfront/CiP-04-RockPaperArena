"use client";
import { useEffect } from "react";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { useRouter } from "next/navigation";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { useTournament } from "@/context";
import { PlayerScoreResponse } from "@/services/api/types";

export default function ScoreboardPage() {
  const {
    tournamentId,
    status,
    loading,
    error,
    advanceRound,
    fetchStatus,
    clearError,
    resetTournament,
  } = useTournament();
  const router = useRouter();

  useEffect(() => {
    if (!tournamentId && !loading) {
      router.push("/");
    }
  }, [tournamentId, loading, router]);

  useEffect(() => {
    if (tournamentId) {
      fetchStatus();
    }
  }, [tournamentId, fetchStatus]);

  const handleNextRound = async () => {
    const finished = await advanceRound();
    if (!finished) {
      router.push("/match");
    }
  };

  if (loading || !status) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!tournamentId) return null;

  const sortedPlayers = [...status.participants].sort(
    (a: PlayerScoreResponse, b: PlayerScoreResponse) => b.score - a.score
  );
  const totalRounds = status.participants.length - 1;
  const isFinalRound = status.currentRound >= totalRounds;

  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f5f5f5" }}>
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

      <Box sx={{ maxWidth: 800, mx: "auto" }}>
        <Typography variant="h3" gutterBottom align="center" sx={{ mb: 4 }}>
          {isFinalRound ? "🏆 Final Results 🏆" : "Scoreboard"}
        </Typography>

        <Typography variant="h5" sx={{ mb: 2 }}>
          {isFinalRound
            ? `Tournament Complete!`
            : `Round ${status.currentRound} Complete`}
        </Typography>

        <TableContainer
          component={Paper}
          sx={{ mb: 4, borderRadius: 2, boxShadow: 3 }}
        >
          <Table>
            <TableHead sx={{ bgcolor: "primary.main" }}>
              <TableRow>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Rank
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Player
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ color: "white", fontWeight: "bold" }}
                >
                  Points
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedPlayers.map(
                (player: PlayerScoreResponse, index: number) => (
                  <TableRow
                    key={player.id}
                    hover
                    sx={{
                      bgcolor:
                        isFinalRound && index === 0
                          ? "success.light"
                          : "inherit",
                    }}
                  >
                    <TableCell>
                      {index === 0 && isFinalRound ? "🥇" : index + 1}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: player.index === 0 ? "bold" : "normal",
                      }}
                    >
                      {player.name} {player.index === 0 && "(You)"}
                    </TableCell>
                    <TableCell align="right">{player.score}</TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ textAlign: "center" }}>
          {isFinalRound ? (
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={() => {
                resetTournament();
                router.push("/");
              }}
              sx={{ px: 4, py: 1.5, fontSize: "1.1rem" }}
            >
              Start New Tournament
            </Button>
          ) : (
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={handleNextRound}
              disabled={loading}
              endIcon={<NavigateNextIcon />}
              sx={{ px: 4, py: 1.5, fontSize: "1.1rem" }}
            >
              Start Next Round
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}
