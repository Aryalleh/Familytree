// SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
// Copyright (c) 2026 Aryalleh (https://github.com/Aryalleh)
// Required Notice: keep this header in all copies. Noncommercial use only; see LICENSE and NOTICE. [id: f0254169-6ce8-4513-a107-c2e8b90a64d3]
export interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
}

export type Role = "admin" | "editor" | "viewer";

export interface User {
  id: number;
  username: string;
  display_name: string;
  role: Role;
  /** may send suggested changes for an admin to review (instead of editing) */
  suggester?: number;
  prefs?: string;
}

export interface Person {
  id: number;
  first_name: string;
  last_name: string;
  nickname: string;
  gender: "male" | "female";
  birth_date: string;
  death_date: string;
  is_deceased: number;
  birth_place: string;
  photo_url: string;
  notes: string;
  father_id: number | null;
  mother_id: number | null;
  clan_id: number | null;
  birth_order?: number | null;
  phone?: string;
  sons_count?: number | null;
  daughters_count?: number | null;
  version?: number;
}

export interface Marriage {
  id: number;
  husband_id: number;
  wife_id: number;
  status: "married" | "divorced" | "widowed";
  marriage_date: string;
  end_date: string;
  notes: string;
  version?: number;
}

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    /** extra fields for the JSON error body (e.g. conflict details) */
    public extra?: Record<string, unknown>,
  ) {
    super(message);
  }
}
