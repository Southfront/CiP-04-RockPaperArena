"use client";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Divider,
} from "@mui/material";
import {
  TournamentMatchResponse,
  PlayerScoreResponse,
} from "@/services/api/types";
import PersonIcon from "@mui/icons-material/Person";

interface MatchInfoCardProps {
  currentMatch: TournamentMatchResponse;
  playerScore: number;
  opponentScore: number;
  participants: PlayerScoreResponse[];
}

export const MatchInfoCard = ({
  currentMatch,
  playerScore,
  opponentScore,
  participants,
}: MatchInfoCardProps) => {
  const opponent = currentMatch.opponent;
  const opponentStats = participants.find((p) => p.id === opponent.id);
  const playerStats = participants.find((p) => p.index === 0);

  const sortedParticipants = [...participants].sort(
    (a, b) => b.score - a.score
  );
  const playerRank = sortedParticipants.findIndex((p) => p.index === 0) + 1;
  const opponentRank =
    sortedParticipants.findIndex((p) => p.id === opponent.id) + 1;

  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", color: "primary.main" }}
        >
          ⚔️ MATCH ⚔️
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            my: 3,
          }}
        >
          <Box sx={{ textAlign: "center", flex: 1 }}>
            <PersonIcon sx={{ fontSize: 48, color: "primary.main" }} />
            <Typography variant="h6" fontWeight="bold">
              {playerStats?.name || "You"}
            </Typography>
            <Chip
              label={`#${playerRank} in tournament`}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ mt: 0.5 }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Tournament Score: {playerStats?.score || 0} pts
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center", px: 3 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Match Score
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography variant="h2" color="primary.main" fontWeight="bold">
                {playerScore}
              </Typography>
              <Typography variant="h3" sx={{ opacity: 0.3 }}>
                -
              </Typography>
              <Typography variant="h2" color="error.main" fontWeight="bold">
                {opponentScore}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Best of {currentMatch.bestOf}
            </Typography>
          </Box>

          <Box sx={{ textAlign: "center", flex: 1 }}>
            <PersonIcon sx={{ fontSize: 48, color: "error.main" }} />
            <Typography variant="h6" fontWeight="bold">
              {opponent.name}
            </Typography>
            <Chip
              label={`#${opponentRank} in tournament`}
              size="small"
              color="error"
              variant="outlined"
              sx={{ mt: 0.5 }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Tournament Score: {opponentStats?.score || 0} pts
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default MatchInfoCard;
