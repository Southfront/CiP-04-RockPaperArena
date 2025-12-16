import { fetchFromBackend } from "./client";

export interface NewPlayerApiModel {
  name: string;
}

export const PlayerService = {
  getAll: () => fetchFromBackend("/Player"),

  // POST /api/Player
  create: (data: NewPlayerApiModel) =>
    fetchFromBackend("/Player", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // GET /api/Player/{id}/schedule
  getSchedule: (id: number) => fetchFromBackend(`/Player/${id}/schedule`),

  // GET /api/Player/{id}/round/{d}
  getRound: (id: number, d: number) =>
    fetchFromBackend(`/Player/${id}/round/${d}`),

  // DELETE /api/Player/{id}
  delete: (id: number) =>
    fetchFromBackend(`/Player/${id}`, { method: "DELETE" }),
};
