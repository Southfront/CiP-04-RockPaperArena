"use client";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import {
  TournamentStartedResponse,
  TournamentStatusResponse,
  TournamentMatchResponse,
  MatchRoundResultsResponse,
} from "@/services/api/types";
import { TournamentService } from "@/services/api/tournament";

interface TournamentContextType {
  // State
  tournamentId: string | null;
  tournamentData: TournamentStartedResponse | null;
  status: TournamentStatusResponse | null;
  currentMatch: TournamentMatchResponse | null;
  lastResult: MatchRoundResultsResponse | null;
  loading: boolean;
  error: string | null;

  // Actions
  startTournament: (
    playerName: string,
    numberOfPlayers: number
  ) => Promise<void>;
  fetchStatus: () => Promise<void>;
  playMove: (move: string) => Promise<void>;
  advanceRound: () => Promise<boolean>;
  checkFinal: () => Promise<boolean>;
  clearError: () => void;
  resetTournament: () => void;
}

const TournamentContext = createContext<TournamentContextType | null>(null);

export const useTournament = () => {
  const context = useContext(TournamentContext);
  if (!context) {
    throw new Error("useTournament must be used within a TournamentProvider");
  }
  return context;
};

interface TournamentProviderProps {
  children: ReactNode;
}

export const TournamentProvider = ({ children }: TournamentProviderProps) => {
  const [tournamentId, setTournamentId] = useState<string | null>(null);
  const [tournamentData, setTournamentData] =
    useState<TournamentStartedResponse | null>(null);
  const [status, setStatus] = useState<TournamentStatusResponse | null>(null);
  const [currentMatch, setCurrentMatch] =
    useState<TournamentMatchResponse | null>(null);
  const [lastResult, setLastResult] =
    useState<MatchRoundResultsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startTournament = useCallback(
    async (playerName: string, numberOfPlayers: number) => {
      setLoading(true);
      setError(null);
      try {
        const result = await TournamentService.start({
          playerName,
          numberOfPlayers,
        });
        setTournamentId(result.id);
        setTournamentData(result);
        setCurrentMatch(result.nextMatch);
        setLastResult(null);

        const statusData = await TournamentService.getStatus(result.id);
        setStatus(statusData);
      } catch (err) {
        console.error(err);
        setError("Failed to start tournament");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const fetchStatus = useCallback(async () => {
    if (!tournamentId) return;

    setLoading(true);
    try {
      const data = await TournamentService.getStatus(tournamentId);
      setStatus(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch tournament status");
    } finally {
      setLoading(false);
    }
  }, [tournamentId]);

  const playMove = useCallback(
    async (move: string) => {
      if (!tournamentId) return;

      setLastResult(null);

      try {
        const result = await TournamentService.play(tournamentId, {
          chosenMove: move,
        });
        setLastResult(result);

        if (currentMatch) {
          setCurrentMatch({
            ...currentMatch,
            score: {
              player: result.playerScore,
              opponent: result.opponentScore,
            },
            playedRounds: result.numberOfRoundsPlayed,
          });
        }

        const statusData = await TournamentService.getStatus(tournamentId);
        setStatus(statusData);
      } catch (err) {
        console.error(err);
        setError("Failed to submit move");
        throw err;
      }
    },
    [tournamentId, currentMatch]
  );

  const advanceRound = useCallback(async () => {
    if (!tournamentId) return false;

    setLoading(true);
    try {
      const response = await TournamentService.advance(tournamentId);

      const finished = !response.nextMatch;

      if (response.nextMatch) {
        setCurrentMatch(response.nextMatch);
      }

      const statusData = await TournamentService.getStatus(tournamentId);
      setStatus(statusData);

      setLastResult(null);

      return finished;
    } catch (err) {
      console.error(err);
      setError("Failed to advance round");
      return false;
    } finally {
      setLoading(false);
    }
  }, [tournamentId]);

  const checkFinal = useCallback(async () => {
    if (!tournamentId) return false;

    try {
      return await TournamentService.getFinal(tournamentId);
    } catch (err) {
      console.error(err);
      return false;
    }
  }, [tournamentId]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const resetTournament = useCallback(() => {
    setTournamentId(null);
    setTournamentData(null);
    setStatus(null);
    setCurrentMatch(null);
    setLastResult(null);
    setError(null);
  }, []);

  return (
    <TournamentContext.Provider
      value={{
        tournamentId,
        tournamentData,
        status,
        currentMatch,
        lastResult,
        loading,
        error,
        startTournament,
        fetchStatus,
        playMove,
        advanceRound,
        checkFinal,
        clearError,
        resetTournament,
      }}
    >
      {children}
    </TournamentContext.Provider>
  );
};
