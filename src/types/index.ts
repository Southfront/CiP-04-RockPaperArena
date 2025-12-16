// Re-export types from the API service for frontend use
export type { 
  PlayerApiModel,
  MatchScoreApiModel,
  TournamentMatchResponse,
  TournamentStartedResponse,
  PlayerScoreResponse,
  TournamentStatusResponse as BackendTournamentStatusResponse,
  MatchRoundResultsResponse,
  Move,
} from '@/services/api/types';

// Frontend-specific types that map to what the API routes return

export interface Player {
  id: number;
  name: string;
  score: number;
}

export interface RoundResult {
  winner: number | "draw"; // 1, 2 or 'draw'
  p1: string | null;
  p2: string | null;
}

export interface MatchResult {
  player1Wins: number;
  player2Wins: number;
  isFinished: boolean;
}

export interface Match {
  result: MatchResult;
}

export interface Opponent {
  id: number;
  name: string;
}

export interface TournamentStatusResponse {
  round: number;
  totalRounds: number;
  participants: Player[];
  players: Player[];
  match?: Match;
  opponent?: Opponent;
  error?: string;
}

export interface PlayResponse {
  match: Match;
  yourMove: string | null;
  opponentMove: string | null;
  roundResult: RoundResult;
  currentMatchRound: number;
  isMatchOver: boolean;
  error?: string;
}

export interface FinalResponse {
  winner: Player;
  players: Player[];
  isFinished: boolean;
  error?: string;
}

export interface AdvanceResponse {
  message: string;
  currentRound: number;
  finished: boolean;
  error?: string;
}
