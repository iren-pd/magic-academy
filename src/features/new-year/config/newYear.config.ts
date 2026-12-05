import { publicAsset } from "@/lib/publicAsset";

export const NEW_YEAR_TARGET = "2027-01-01T00:00:00+02:00";

export const NEW_YEAR_TARGET_MS = new Date(NEW_YEAR_TARGET).getTime();

export const NEW_YEAR_STORAGE_KEY = "magic-academy:new-year-2027";

export const newYearAssets = {
  waitingBackground: publicAsset("assets/backgrounds/invitation-background.png"),
  castleBackground: publicAsset("assets/backgrounds/countdown-background.png"),
  envelope: publicAsset("assets/objects/invitation-envelope.png"),
  envelopeBack: publicAsset("assets/objects/invitation-envelope-back.png"),
  envelopeOpen: publicAsset("assets/objects/invitation-envelope-open.png"),
  envelopeFront: publicAsset("assets/objects/invitation-envelope-front.png"),
  envelopeFlap: publicAsset("assets/objects/invitation-envelope-flap.png"),
  paper: publicAsset("assets/objects/invitation-paper.png"),
} as const;

// Offsets are percentages of the back-wall stage (1562×1007).
// The flap hinge corners sit on the back wall's top edge; percentages include PNG padding.
export const envelopeLayout = {
  stageWidth: "min(72vw, calc(56dvh * 1562 / 1007), 860px)",
  aspectRatio: "1562 / 1007",
  flap: {
    width: "96.18%",
    left: "1.31%",
    top: "-29.94%",
    alignRotate: -3,
    alignOrigin: "5.29% 81.77%",
    hingeOrigin: "50% 81.8%",
    closedRotateX: 68,
    openRotateX: 0,
  },
  closed: {
    width: "97.12%",
    left: "1.38%",
    top: "0.5%",
  },
  pocket: {
    width: "66%",
    left: "17%",
    top: "8%",
    height: "74%",
  },
  paper: {
    width: "100%",
    left: "0%",
    startTop: "64%",
    endTop: "0%",
  },
  glow: {
    width: "34%",
    left: "33%",
    top: "22%",
  },
} as const;

export const letterTextInset = {
  top: "24%",
  right: "12%",
  bottom: "22%",
  left: "12%",
} as const;

export const countdownUnits = [
  { key: "days", label: "Дни" },
  { key: "hours", label: "Часы" },
  { key: "minutes", label: "Минуты" },
  { key: "seconds", label: "Секунды" },
] as const;

export type CountdownUnitKey = (typeof countdownUnits)[number]["key"];

const PAPER_WIDTH = 1448;
const PAPER_HEIGHT = 1086;
const PAPER_SCALE = 0.82;

/** Layout size where the letter text fits inside the frame. The card is then scaled down to the viewport. */
export const letterDesign = {
  width: 1160,
  height: 870,
};

export function letterFrame(viewportWidth: number, viewportHeight: number): { width: number; height: number } {
  const availableHeight = Math.max(320, viewportHeight - 32);
  const availableWidth = Math.max(260, viewportWidth - 48);
  let imageHeight = availableHeight * PAPER_SCALE;
  let imageWidth = imageHeight * (PAPER_WIDTH / PAPER_HEIGHT);
  if (imageWidth > availableWidth * PAPER_SCALE) {
    imageWidth = availableWidth * PAPER_SCALE;
    imageHeight = imageWidth * (PAPER_HEIGHT / PAPER_WIDTH);
  }
  return { width: imageWidth, height: imageHeight };
}

const snowflakes = [
  { left: "6%", delay: "0s", duration: "13s", size: 5 },
  { left: "14%", delay: "1.6s", duration: "11s", size: 3 },
  { left: "23%", delay: "0.4s", duration: "15s", size: 4 },
  { left: "31%", delay: "2.2s", duration: "12s", size: 3 },
  { left: "42%", delay: "0.8s", duration: "14s", size: 5 },
  { left: "53%", delay: "1.9s", duration: "10s", size: 3 },
  { left: "64%", delay: "0.2s", duration: "16s", size: 4 },
  { left: "73%", delay: "2.8s", duration: "12s", size: 3 },
  { left: "82%", delay: "1.1s", duration: "13s", size: 5 },
  { left: "91%", delay: "0.6s", duration: "15s", size: 3 },
  { left: "18%", delay: "3.1s", duration: "12s", size: 4 },
  { left: "48%", delay: "2.4s", duration: "11s", size: 3 },
  { left: "67%", delay: "3.6s", duration: "14s", size: 4 },
  { left: "86%", delay: "1.4s", duration: "12s", size: 3 },
] as const;

const sparks = [
  { left: "22%", top: "28%", size: 3 },
  { left: "30%", top: "62%", size: 2 },
  { left: "46%", top: "22%", size: 4 },
  { left: "58%", top: "70%", size: 2 },
  { left: "70%", top: "34%", size: 3 },
  { left: "78%", top: "58%", size: 2 },
  { left: "38%", top: "46%", size: 3 },
  { left: "62%", top: "40%", size: 2 },
] as const;

export const newYearParticles = { snowflakes, sparks };
