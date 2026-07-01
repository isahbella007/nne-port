"use client";

import { Fragment } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "next/link";
import { colors, monoFont, accentGradient } from "@/theme/theme";
import ValueMap from "@/components/ValueMap";
import type { Portfolio } from "@/content/portfolio";

const outlineCtaSx = {
  borderColor: colors.borderLine,
  color: colors.inkPrimary,
  px: 3.5,
  py: 1.35,
  borderRadius: 999,
  fontSize: "0.95rem",
  "&:hover": { borderColor: colors.orchidAccent, color: colors.orchidAccent, bgcolor: colors.lavenderMist },
} as const;

const gradientText = {
  background: accentGradient,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
} as const;

function HighlightedSummary({ text, highlights }: { text: string; highlights: string[] }) {
  if (highlights.length === 0) return <>{text}</>;
  const escaped = highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return (
    <>
      {parts.map((part, i) =>
        highlights.includes(part) ? (
          <Box component="span" key={i} sx={{ color: colors.orchidAccent, fontWeight: 600, fontStyle: "normal" }}>
            {part}
          </Box>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

export default function Hero({ data }: { data: Portfolio }) {
  const [first, ...rest] = data.name.split(" ");

  return (
    <Box component="header" sx={{ pt: { xs: 6, md: 8 }, pb: { xs: 8, md: 12 } }}>
      {/* Name — two-tone */}
      <Typography variant="h1" component="h1">
        <Box component="span" sx={gradientText}>
          {first}
        </Box>
        {rest.length > 0 && (
          <Box component="span" sx={{ color: colors.inkPrimary }}>
            {" "}
            {rest.join(" ")}
          </Box>
        )}
      </Typography>

      {/* Role + availability */}
      <Box sx={{ mt: 2, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
        <Box
          component="p"
          sx={{ fontFamily: monoFont, fontWeight: 500, fontSize: { xs: "1rem", md: "1.15rem" }, letterSpacing: "0.04em", color: colors.inkBody }}
        >
          {data.role}
        </Box>
        {data.available && (
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              px: 1.5,
              py: 0.5,
              borderRadius: 999,
              bgcolor: colors.lavenderMist,
              border: `1px solid ${colors.borderLine}`,
              fontFamily: monoFont,
              fontSize: "0.78rem",
              fontWeight: 500,
              color: colors.orchidDeep,
            }}
          >
            <Box component="span" className="status-dot" sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#22C55E" }} />
            Open to work
          </Box>
        )}
      </Box>

      {/* Short summary */}
      <Box sx={{ mt: 3.5, display: "flex", gap: 2.5, maxWidth: "60ch" }}>
        <Box sx={{ width: 4, borderRadius: 2, background: accentGradient, flexShrink: 0 }} />
        <Typography sx={{ fontFamily: monoFont, fontStyle: "italic", fontSize: { xs: "0.98rem", md: "1.08rem" }, lineHeight: 1.7, color: colors.inkBody }}>
          <HighlightedSummary text={data.summary} highlights={data.summaryHighlights} />
        </Typography>
      </Box>

      {/* CTAs */}
      <Box sx={{ mt: 4, display: "flex", flexWrap: "wrap", gap: 1.5 }}>
        <Button
          variant="contained"
          disableElevation
          component={Link}
          href="/cv"
          sx={{ background: accentGradient, color: "#FFFFFF", px: 3.5, py: 1.35, borderRadius: 999, fontSize: "0.95rem", boxShadow: "0 12px 28px -10px rgba(124,58,237,0.6)", "&:hover": { filter: "brightness(1.07)" } }}
        >
          View CV →
        </Button>
        <Button variant="outlined" component={Link} href="/certificates" sx={outlineCtaSx}>
          Certificates
        </Button>
        <Button variant="outlined" component={Link} href="/projects" sx={outlineCtaSx}>
          Projects
        </Button>
      </Box>

      {/* Core capabilities */}
      <Box sx={{ mt: { xs: 6, md: 8 } }}>
        <Box component="span" sx={{ fontFamily: monoFont, fontWeight: 600, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", ...gradientText }}>
          Core Capabilities
        </Box>
        <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1.25 }}>
          {data.capabilities.map((cap) => (
            <Box
              key={cap}
              sx={{
                px: 1.75,
                py: 0.7,
                borderRadius: 999,
                bgcolor: colors.lavenderMist,
                border: `1px solid ${colors.borderLine}`,
                fontFamily: monoFont,
                fontSize: "0.82rem",
                fontWeight: 500,
                color: colors.orchidDeep,
              }}
            >
              {cap}
            </Box>
          ))}
        </Box>
      </Box>

      {/* The Value Map */}
      <Box sx={{ mt: { xs: 4, md: 5 } }}>
        <Typography variant="h2" component="h2" sx={{ mb: { xs: 3, md: 4 }}}>
          Value Proposition Map
        </Typography>
        <ValueMap quadrants={data.valueMap} />
      </Box>
    </Box>
  );
}
