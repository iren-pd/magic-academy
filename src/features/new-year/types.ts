export type NewYearPhase = "countdown" | "celebration" | "envelope" | "opening" | "letter" | "completed";

export interface NewYearStoredState {
  newYearReached: boolean;
  invitationShown: boolean;
  invitationAccepted: boolean;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  complete: boolean;
}

export interface NewYearSceneNodes {
  countdown: HTMLElement | null;
  digits: HTMLElement | null;
  sparks: HTMLElement | null;
  waitingBackground: HTMLElement | null;
  castleBackground: HTMLElement | null;
  envelope: HTMLElement | null;
  closedEnvelope: HTMLElement | null;
  flap: HTMLElement | null;
  glow: HTMLElement | null;
  sealParticles: HTMLElement | null;
  pocket: HTMLElement | null;
  slidingPaper: HTMLElement | null;
  letter: HTMLElement | null;
  letterText: HTMLElement | null;
}
