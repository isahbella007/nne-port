import { createTheme } from "@mui/material/styles";

/**
 * Single source of truth for the palette.
 * Names mirror the design spec so you can grep for intent, not hex codes.
 */
export const colors = {
  pageBg: "#F4F1FE", // Soft lavender canvas
  cardBg: "#FFFFFF", // White cards float above the canvas
  inkPrimary: "#1A1033", // Near-black with a violet undertone
  inkBody: "#4B4564", // Body text, muted violet-grey
  onDark: "#F5F3FF", // Text on the gradient hero

  // ── Purple scale (light → deep) for color pops ───────────────
  purpleLight: "#C084FC",
  purple: "#A855F7",
  violet: "#8B5CF6",
  orchidAccent: "#7C3AED", // Primary accent
  orchidDeep: "#6D28D9",
  violetDeep: "#4C1D95",

  lavenderMist: "#F3EEFE", // Soft fills for pills / tints
  lavenderTint: "#FBFAFF", // Faintest wash for card backgrounds
  borderLine: "#E7E0FB", // Violet-tinted hairline
} as const;

/** Signature gradients. */
export const heroGradient =
  "linear-gradient(135deg, #4C1D95 0%, #6D28D9 42%, #9333EA 78%, #A855F7 100%)";
export const accentGradient = "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)";
/** Per-card accent gradients so each expertise tile pops a different shade. */
export const cardAccents = [
  "linear-gradient(135deg, #6D28D9, #9333EA)",
  "linear-gradient(135deg, #7C3AED, #A855F7)",
  "linear-gradient(135deg, #8B5CF6, #C084FC)",
  "linear-gradient(135deg, #9333EA, #C084FC)",
];

/** Layered soft shadows that give cards real depth on the tinted canvas. */
export const cardShadow = "0 2px 6px rgba(76,29,149,0.05), 0 14px 34px -16px rgba(76,29,149,0.18)";
export const cardShadowHover = "0 4px 10px rgba(124,58,237,0.14), 0 28px 56px -18px rgba(124,58,237,0.42)";

/** Font stacks. The CSS vars are wired up in layout.tsx via next/font. */
export const sansFont =
  "var(--font-sans), 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
export const monoFont =
  "var(--font-mono), 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export const theme = createTheme({
  palette: {
    mode: "light",
    background: { default: colors.pageBg, paper: colors.cardBg },
    primary: { main: colors.orchidAccent, dark: colors.orchidDeep },
    text: { primary: colors.inkPrimary, secondary: colors.inkBody },
    divider: colors.borderLine,
  },
  typography: {
    // Monospace is the lead voice — gives the whole site its technical personality.
    fontFamily: monoFont,
    // Her name / main page title — huge, crisp, dark.
    h1: {
      fontWeight: 800,
      fontSize: "clamp(2.6rem, 5.5vw, 4.25rem)",
      lineHeight: 1.0,
      letterSpacing: "-0.03em",
      color: colors.inkPrimary,
    },
    // Big section headings.
    h2: {
      fontWeight: 700,
      fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
      color: colors.inkPrimary,
    },
    // Project / card names.
    h3: {
      fontWeight: 700,
      fontSize: "clamp(1.25rem, 2vw, 1.6rem)",
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
      color: colors.inkPrimary,
    },
    subtitle1: {
      fontFamily: monoFont,
      fontWeight: 500,
      fontSize: "1.1rem",
      color: colors.inkBody,
    },
    // Longer reading copy uses the sans for legibility.
    body1: { fontFamily: sansFont, fontWeight: 400, fontSize: "1rem", lineHeight: 1.65, color: colors.inkBody },
    body2: { fontFamily: sansFont, fontWeight: 400, fontSize: "0.92rem", lineHeight: 1.65, color: colors.inkBody },
    button: { fontFamily: monoFont, textTransform: "none", fontWeight: 700 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: colors.pageBg },
      },
    },
  },
});
