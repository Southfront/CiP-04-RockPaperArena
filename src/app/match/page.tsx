"use client";
import { useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Chip,
  Stack,
  Snackbar,
  Alert,
  Grid,
} from "@mui/material";
import { useRouter } from "next/navigation";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import { useTournament } from "@/context";
import { TournamentStandings } from "@/components/TournamentStandings";
import { MatchInfoCard } from "@/components/MatchInfoCard";

type Move = "rock" | "paper" | "scissors";

export default function MatchPage() {
  const {
    tournamentId,
    status,
    currentMatch,
    lastResult,
    loading,
    error,
    playMove,
    advanceRound,
    clearError,
  } = useTournament();
  const router = useRouter();

  // Redirect if no tournament
  useEffect(() => {
    if (!tournamentId && !loading) {
      router.push("/");
    }
  }, [tournamentId, loading, router]);

  const handleMove = async (move: Move) => {
    await playMove(move).catch(() => {
      // Error handled by context
    });
  };

  const handleNextMatch = async () => {
    // When match is over, call advance to get next match and continue playing
    const finished = await advanceRound();
    if (finished) {
      // Tournament is completely done
      router.push("/scoreboard");
    }
    // Otherwise stay on match page with new opponent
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

  const isMatchOver = lastResult?.isMatchOver || false;
  const totalRounds = status.participants.length - 1;
  // Tournament is over when we're on the last round AND the match is over
  const isTournamentOver = status.currentRound === totalRounds && isMatchOver;
  const playerScore =
    lastResult?.playerScore ?? currentMatch?.score.player ?? 0;
  const opponentScore =
    lastResult?.opponentScore ?? currentMatch?.score.opponent ?? 0;

  return (
    <Box sx={{ minHeight: "100vh", p: 3, background: "#f5f5f5" }}>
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

      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        {/* Header */}
        <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
          🏆 Round {status.currentRound} of {totalRounds}
        </Typography>

        <Grid container spacing={3}>
          {/* Left side - Tournament standings */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TournamentStandings
              participants={status.participants}
              currentPlayerIndex={0}
              opponentId={currentMatch?.opponent.id}
            />
          </Grid>

          {/* Right side - Match area */}
          <Grid size={{ xs: 12, md: 8 }}>
            {currentMatch && (
              <MatchInfoCard
                currentMatch={currentMatch}
                playerScore={playerScore}
                opponentScore={opponentScore}
                participants={status.participants}
              />
            )}

            {/* Last hand result - only show during match, not when over */}
            {!isMatchOver &&
              lastResult &&
              lastResult.roundResults &&
              lastResult.roundResults.playerMove &&
              lastResult.roundResults.opponentMove && (
                <Card
                  sx={{
                    mb: 3,
                    bgcolor: lastResult.roundResults.isPlayerWin
                      ? "success.light"
                      : lastResult.roundResults.isDraw
                      ? "grey.100"
                      : "error.light",
                    border: 2,
                    borderColor: lastResult.roundResults.isPlayerWin
                      ? "success.main"
                      : lastResult.roundResults.isDraw
                      ? "grey.400"
                      : "error.main",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                      Round {lastResult.numberOfRoundsPlayed} Result
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 3,
                        my: 2,
                      }}
                    >
                      <Box sx={{ textAlign: "center" }}>
                        <Typography variant="body2" color="text.secondary">
                          You
                        </Typography>
                        <Typography variant="h1">
                          {lastResult.roundResults.playerMove.toLowerCase() ===
                          "rock"
                            ? "🪨"
                            : lastResult.roundResults.playerMove.toLowerCase() ===
                              "paper"
                            ? "📄"
                            : "✂️"}
                        </Typography>
                        <Typography variant="caption" fontWeight="bold">
                          {lastResult.roundResults.playerMove}
                        </Typography>
                      </Box>
                      <Typography variant="h4" sx={{ opacity: 0.5 }}>
                        VS
                      </Typography>
                      <Box sx={{ textAlign: "center" }}>
                        <Typography variant="body2" color="text.secondary">
                          {currentMatch?.opponent.name}
                        </Typography>
                        <Typography variant="h1">
                          {lastResult.roundResults.opponentMove.toLowerCase() ===
                          "rock"
                            ? "🪨"
                            : lastResult.roundResults.opponentMove.toLowerCase() ===
                              "paper"
                            ? "📄"
                            : "✂️"}
                        </Typography>
                        <Typography variant="caption" fontWeight="bold">
                          {lastResult.roundResults.opponentMove}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={
                        lastResult.roundResults.isPlayerWin
                          ? "YOU WON THIS ROUND! 🎉"
                          : lastResult.roundResults.isDraw
                          ? "DRAW - PLAY AGAIN 🤝"
                          : "OPPONENT WON THIS ROUND 😤"
                      }
                      color={
                        lastResult.roundResults.isPlayerWin
                          ? "success"
                          : lastResult.roundResults.isDraw
                          ? "default"
                          : "error"
                      }
                      sx={{ mt: 1, fontSize: "1.1rem", py: 2.5, px: 2 }}
                    />
                    <Typography
                      variant="body1"
                      sx={{ mt: 2, fontWeight: "bold" }}
                    >
                      Current Score: {lastResult.playerScore} -{" "}
                      {lastResult.opponentScore}
                    </Typography>
                  </CardContent>
                </Card>
              )}

            {/* Action area */}
            {!isMatchOver ? (
              <Card sx={{ p: 3 }}>
                <Typography
                  variant="h6"
                  align="center"
                  gutterBottom
                  color="text.secondary"
                >
                  Choose your move!
                </Typography>
                <Stack
                  direction="row"
                  spacing={3}
                  justifyContent="center"
                  sx={{ mt: 2 }}
                >
                  {(["rock", "paper", "scissors"] as Move[]).map((m) => (
                    <Box
                      key={m}
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <Button
                        variant="contained"
                        size="large"
                        onClick={() => handleMove(m)}
                        sx={{
                          width: 100,
                          height: 100,
                          borderRadius: "50%",
                          fontSize: "2.5rem",
                          transition: "transform 0.2s",
                          "&:hover": {
                            transform: "scale(1.1)",
                          },
                        }}
                      >
                        {m === "rock" ? "🪨" : m === "paper" ? "📄" : "✂️"}
                      </Button>
                      <Typography
                        align="center"
                        sx={{
                          mt: 1,
                          textTransform: "capitalize",
                          fontWeight: 500,
                        }}
                      >
                        {m}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Card>
            ) : (
              <>
                {/* Match Over Card */}
                <Card
                  sx={{
                    p: 4,
                    textAlign: "center",
                    bgcolor:
                      playerScore > opponentScore
                        ? "success.light"
                        : "error.light",
                  }}
                >
                  {/* Show how the match went (Best of 3 summary) */}
                  {lastResult && lastResult.roundResults && (
                    <Box sx={{ mb: 3 }}>
                      <Typography
                        variant="h6"
                        gutterBottom
                        color="text.secondary"
                      >
                        Final Round
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 3,
                          my: 2,
                        }}
                      >
                        <Box sx={{ textAlign: "center" }}>
                          <Typography variant="h1">
                            {lastResult.roundResults.playerMove.toLowerCase() ===
                            "rock"
                              ? "🪨"
                              : lastResult.roundResults.playerMove.toLowerCase() ===
                                "paper"
                              ? "📄"
                              : "✂️"}
                          </Typography>
                          <Typography variant="caption">
                            {lastResult.roundResults.playerMove}
                          </Typography>
                        </Box>
                        <Typography variant="h5" sx={{ opacity: 0.5 }}>
                          VS
                        </Typography>
                        <Box sx={{ textAlign: "center" }}>
                          <Typography variant="h1">
                            {lastResult.roundResults.opponentMove.toLowerCase() ===
                            "rock"
                              ? "🪨"
                              : lastResult.roundResults.opponentMove.toLowerCase() ===
                                "paper"
                              ? "📄"
                              : "✂️"}
                          </Typography>
                          <Typography variant="caption">
                            {lastResult.roundResults.opponentMove}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  )}

                  <Typography variant="h3" gutterBottom fontWeight="bold">
                    {playerScore > opponentScore
                      ? "🎉 You Won the Match! 🎉"
                      : playerScore < opponentScore
                      ? "😔 You Lost the Match"
                      : "🤝 Match Draw"}
                  </Typography>
                  <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
                    Final Score: {playerScore} - {opponentScore}
                  </Typography>
                  {isTournamentOver ? (
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => router.push("/scoreboard")}
                      endIcon={<SportsMmaIcon />}
                      sx={{ px: 4, py: 1.5, fontSize: "1.1rem" }}
                    >
                      View Final Results
                    </Button>
                  ) : (
                    <Stack direction="row" spacing={2} justifyContent="center">
                      <Button
                        variant="contained"
                        size="large"
                        onClick={handleNextMatch}
                        disabled={loading}
                        sx={{ px: 4, py: 1.5, fontSize: "1.1rem" }}
                      >
                        {loading ? "Loading..." : "Next Match"}
                      </Button>
                      <Button
                        variant="outlined"
                        size="large"
                        onClick={() => router.push("/scoreboard")}
                        endIcon={<SportsMmaIcon />}
                        sx={{ px: 4, py: 1.5, fontSize: "1.1rem" }}
                      >
                        View Scoreboard
                      </Button>
                    </Stack>
                  )}
                </Card>
              </>
            )}
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
