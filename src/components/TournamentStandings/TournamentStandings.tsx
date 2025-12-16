"use client";
import { Box, Typography, Paper, Chip } from "@mui/material";
import { PlayerScoreResponse } from "@/services/api/types";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

interface TournamentStandingsProps {
  participants: PlayerScoreResponse[];
  currentPlayerIndex?: number;
  opponentId?: number;
}

export const TournamentStandings = ({
  participants,
  currentPlayerIndex = 0,
  opponentId,
}: TournamentStandingsProps) => {
  const sortedParticipants = [...participants].sort(
    (a, b) => b.score - a.score
  );
  const leader = sortedParticipants[0];
  const currentPlayer = participants.find(
    (p) => p.index === currentPlayerIndex
  );
  const currentPlayerRank =
    sortedParticipants.findIndex((p) => p.index === currentPlayerIndex) + 1;

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Typography
        variant="h6"
        gutterBottom
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <EmojiEventsIcon color="warning" />
        Tournament Standings
      </Typography>

      <Box sx={{ mb: 2, p: 1, bgcolor: "warning.light", borderRadius: 1 }}>
        <Typography variant="body2" color="text.secondary">
          Current Leader
        </Typography>
        <Typography variant="subtitle1" fontWeight="bold">
          {leader.name} - {leader.score} pts
        </Typography>
      </Box>

      {currentPlayer && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Your Position
          </Typography>
          <Typography variant="subtitle1">
            #{currentPlayerRank} - {currentPlayer.name} ({currentPlayer.score}{" "}
            pts)
          </Typography>
        </Box>
      )}

      <Box sx={{ maxHeight: 200, overflowY: "auto" }}>
        {sortedParticipants.map((p, i) => (
          <Box
            key={p.id}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: 0.5,
              px: 1,
              borderRadius: 1,
              bgcolor:
                p.index === currentPlayerIndex
                  ? "primary.light"
                  : p.id === opponentId
                  ? "error.light"
                  : "transparent",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="body2" sx={{ width: 24 }}>
                #{i + 1}
              </Typography>
              <Typography variant="body2">{p.name}</Typography>
              {p.index === currentPlayerIndex && (
                <Chip label="You" size="small" color="primary" />
              )}
              {p.id === opponentId && (
                <Chip label="Next" size="small" color="error" />
              )}
            </Box>
            <Typography variant="body2" fontWeight="bold">
              {p.score}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default TournamentStandings;
