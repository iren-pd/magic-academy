import { useSyncExternalStore } from "react";
import { NEW_YEAR_STORAGE_KEY } from "@/features/new-year/config/newYear.config";
import type { NewYearStoredState } from "@/features/new-year/types";

const LEGACY_INVITATION_KEY = "magic-academy.invitation";

const emptyState: NewYearStoredState = {
  newYearReached: false,
  invitationShown: false,
  invitationAccepted: false,
};

function readLegacyAccepted(): boolean {
  if (typeof localStorage === "undefined") return false;
  try {
    return localStorage.getItem(LEGACY_INVITATION_KEY) === "accepted";
  } catch {
    return false;
  }
}

function normalize(value: unknown): NewYearStoredState {
  if (!value || typeof value !== "object") {
    return readLegacyAccepted()
      ? { newYearReached: true, invitationShown: true, invitationAccepted: true }
      : emptyState;
  }
  const data = value as Partial<NewYearStoredState>;
  return {
    newYearReached: data.newYearReached === true,
    invitationShown: data.invitationShown === true,
    invitationAccepted: data.invitationAccepted === true,
  };
}

function readStored(): NewYearStoredState {
  if (typeof localStorage === "undefined") return emptyState;
  try {
    const raw = localStorage.getItem(NEW_YEAR_STORAGE_KEY);
    if (!raw) return normalize(null);
    return normalize(JSON.parse(raw) as unknown);
  } catch {
    return emptyState;
  }
}

let state = readStored();
let resetEpoch = 0;
const listeners = new Set<() => void>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

function write(next: NewYearStoredState): void {
  state = next;
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(NEW_YEAR_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The prologue keeps working in memory when storage is blocked.
    }
  }
  emit();
}

export function getNewYearState(): NewYearStoredState {
  return state;
}

export function getNewYearResetEpoch(): number {
  return resetEpoch;
}

export function subscribeNewYearState(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function markNewYearReached(): void {
  if (state.newYearReached) return;
  write({ ...state, newYearReached: true });
}

export function markInvitationShown(): void {
  if (state.invitationShown) return;
  write({ ...state, invitationShown: true });
}

export function acceptNewYearInvitation(): void {
  if (state.invitationAccepted && state.invitationShown) return;
  write({ newYearReached: true, invitationShown: true, invitationAccepted: true });
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(LEGACY_INVITATION_KEY, "accepted");
    } catch {
      // The new key already records acceptance.
    }
  }
}

export function resetNewYearPrologue(): void {
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.removeItem(NEW_YEAR_STORAGE_KEY);
      localStorage.removeItem(LEGACY_INVITATION_KEY);
    } catch {
      // In-memory reset still returns this tab to the countdown.
    }
  }
  state = emptyState;
  resetEpoch += 1;
  emit();
}

export function useNewYearState(): NewYearStoredState {
  return useSyncExternalStore(subscribeNewYearState, getNewYearState, getNewYearState);
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== NEW_YEAR_STORAGE_KEY && event.key !== LEGACY_INVITATION_KEY) return;
    state = readStored();
    emit();
  });
}
