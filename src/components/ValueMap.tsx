"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { colors, monoFont, accentGradient } from "@/theme/theme";
import type { Portfolio } from "@/content/portfolio";

type Quadrant = Portfolio["valueMap"][number];

/** How many groups to show before a quadrant collapses behind "See more". */
const COLLAPSED_GROUPS = 1;

/** Subtle purple-family tint + accent colour per quadrant (TL, TR, BL, BR). */
const quadrantStyles = [
  { bg: "#F1ECFD", accent: "#7C3AED" },
  { bg: "#EDE9FC", accent: "#A855F7" },
  { bg: "#F5EDFB", accent: "#9333EA" },
  { bg: "#EAECFD", accent: "#6D28D9" },
];

function Group({ group, accent }: { group: Quadrant["groups"][number]; accent: string }) {
  return (
    <Box>
      <Typography component="h3" sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "0.98rem", color: colors.inkPrimary }}>
        {group.title}
      </Typography>
      <Box component="ul" sx={{ mt: 1, pl: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 0.75 }}>
        {group.points.map((point) => (
          <Box component="li" key={point} sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
            <Box component="span" sx={{ color: accent, fontWeight: 700, lineHeight: 1.6, flexShrink: 0 }}>
              ▹
            </Box>
            <Typography variant="body2" sx={{ color: colors.inkBody }}>
              {point}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function QuadrantBlock({ q, accent, bg }: { q: Quadrant; accent: string; bg: string }) {
  const [open, setOpen] = useState(false);
  const hiddenCount = q.groups.length - COLLAPSED_GROUPS;
  const visibleGroups = open ? q.groups : q.groups.slice(0, COLLAPSED_GROUPS);

  return (
    <Box sx={{ bgcolor: bg, p: { xs: 3.5, md: 5 }, display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box
        component="span"
        sx={{
          fontFamily: monoFont,
          fontWeight: 600,
          fontSize: "0.72rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: accent,
        }}
      >
        {q.label}
      </Box>

      {visibleGroups.map((group) => (
        <Group key={group.title} group={group} accent={accent} />
      ))}

      {hiddenCount > 0 && (
        <Box
          component="button"
          onClick={() => setOpen((v) => !v)}
          sx={{
            alignSelf: "flex-start",
            p: 0,
            border: "none",
            background: "none",
            cursor: "pointer",
            fontFamily: monoFont,
            fontWeight: 700,
            fontSize: "0.78rem",
            color: accent,
            "&:hover": { textDecoration: "underline" },
          }}
        >
          {open ? "Show less ▲" : `See more (+${hiddenCount}) ▾`}
        </Box>
      )}

      {q.pills && q.pills.length > 0 && (
        <Box sx={{ mt: "auto", pt: 1, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
          {q.pills.map((pill) => (
            <Box
              key={pill}
              sx={{
                px: 1.25,
                py: 0.35,
                borderRadius: 999,
                bgcolor: "rgba(255,255,255,0.65)",
                border: `1px solid ${accent}33`,
                fontFamily: monoFont,
                fontSize: "0.7rem",
                fontWeight: 500,
                color: accent,
              }}
            >
              {pill}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default function ValueMap({ quadrants }: { quadrants: Quadrant[] }) {
  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: { xs: 2, md: 2 },
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gridTemplateRows: { md: "1fr 1fr" },
        boxShadow: "0 24px 60px -30px rgba(76,29,149,0.35)",
      }}
    >
      {quadrants.map((q, i) => (
        <QuadrantBlock key={q.label} q={q} accent={quadrantStyles[i % 4].accent} bg={quadrantStyles[i % 4].bg} />
      ))}

      {/* The big colored + — only on the 2×2 desktop grid */}
      <Box aria-hidden sx={{ display: { xs: "none", md: "block" }, position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}>
        <Box sx={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: "3px", transform: "translateX(-50%)", background: accentGradient }} />
        <Box sx={{ position: "absolute", left: 0, right: 0, top: "50%", height: "3px", transform: "translateY(-50%)", background: accentGradient }} />
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: accentGradient,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            fontFamily: monoFont,
            fontWeight: 800,
            fontSize: "1.5rem",
            lineHeight: 1,
            boxShadow: "0 8px 24px -6px rgba(124,58,237,0.7)",
          }}
        >
          +
        </Box>
      </Box>
    </Box>
  );
}
