export interface PlayerApiModel {
  id: number;
  name: string;
}

export interface MatchScoreApiModel {
  player: number;
  opponent: number;
}

export interface TournamentMatchResponse {
  playedRounds: number;
  bestOf: number;
  opponent: PlayerApiModel;
  score: MatchScoreApiModel;
}

export interface TournamentStartedResponse {
  id: string;
  player: PlayerApiModel;
  nextMatch: TournamentMatchResponse;
}

export interface PlayerScoreResponse {
  id: number;
  index: number;
  name: string;
  score: number;
}

export interface TournamentStatusResponse {
  participants: PlayerScoreResponse[];
  currentRound: number;
}

export interface RoundResultsResponse {
  playerMove: string;
  opponentMove: string;
  isDraw: boolean;
  isPlayerWin: boolean;
  isOpponentWin: boolean;
}

export interface MatchRoundResultsResponse {
  currentRound: number;
  numberOfRoundsPlayed: number;
  roundResults: RoundResultsResponse;
  isMatchOver: boolean;
  playerScore: number;
  opponentScore: number;
  winningPlayer: PlayerApiModel | null;
}

export type Move = "rock" | "paper" | "scissors";

// API Request types
export interface StartTournamentRequest {
  playerName: string;
  numberOfPlayers: number;
}

export interface PlayMoveRequest {
  chosenMove: string;
}

export interface TournamentAdvancedResponse {
  nextMatch: TournamentMatchResponse | null;
}
