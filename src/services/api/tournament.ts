import { fetchFromBackend } from "./client";
import {
  TournamentStartedResponse,
  TournamentStatusResponse,
  MatchRoundResultsResponse,
  StartTournamentRequest,
  PlayMoveRequest,
  TournamentAdvancedResponse,
} from "./types";

export const TournamentService = {
  // POST /api/Tournament/start
  start: (data: StartTournamentRequest) =>
    fetchFromBackend<TournamentStartedResponse>("/Tournament/start", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // GET /api/Tournament/{tournamentId}/status
  getStatus: (tournamentId: string) =>
    fetchFromBackend<TournamentStatusResponse>(
      `/Tournament/${tournamentId}/status`
    ),

  // POST /api/Tournament/{tournamentId}/play
  play: (tournamentId: string, data: PlayMoveRequest) =>
    fetchFromBackend<MatchRoundResultsResponse>(
      `/Tournament/${tournamentId}/play`,
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    ),

  // POST /api/Tournament/{tournamentId}/advance
  advance: (tournamentId: string) =>
    fetchFromBackend<TournamentAdvancedResponse>(
      `/Tournament/${tournamentId}/advance`,
      {
        method: "POST",
      }
    ),

  // GET /api/Tournament/{tournamentId}/final
  getFinal: (tournamentId: string) =>
    fetchFromBackend<boolean>(`/Tournament/${tournamentId}/final`),
};
