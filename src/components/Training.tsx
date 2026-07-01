import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { colors, monoFont, accentGradient } from "@/theme/theme";
import type { Portfolio } from "@/content/portfolio";

const gradientText = {
  background: accentGradient,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
} as const;

function TagList({ label, items, accent }: { label: string; items: string[]; accent: string }) {
  return (
    <Box>
      <Box component="span" sx={{ fontFamily: monoFont, fontSize: "0.72rem", fontWeight: 600, color: accent }}>
        {label}
      </Box>
      <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
        {items.map((item) => (
          <Box
            key={item}
            sx={{
              px: 1.25,
              py: 0.4,
              borderRadius: 999,
              bgcolor: colors.cardBg,
              border: `1px solid ${colors.borderLine}`,
              fontFamily: monoFont,
              fontSize: "0.74rem",
              fontWeight: 500,
              color: colors.inkBody,
            }}
          >
            {item}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function Training({ data }: { data: Portfolio }) {
  if (data.training.length === 0) return null;

  return (
    <Box component="section" sx={{ pb: { xs: 8, md: 11 } }}>
      <Box component="span" sx={{ fontFamily: monoFont, fontWeight: 600, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", ...gradientText }}>
        Knowledge Transfer
      </Box>
      <Typography variant="h2" component="h2" sx={{ mt: 1, mb: { xs: 3, md: 4 } }}>
        Training Delivered
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {data.training.map((t) => (
          <Box key={t.title} sx={{ bgcolor: "#F1ECFD", borderRadius: 4, p: { xs: 3, md: 4 }, display: "flex", flexDirection: "column", gap: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
              <Typography component="h3" sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "1.15rem", color: colors.inkPrimary }}>
                {t.title}
              </Typography>
              {t.role && (
                <Box
                  component="span"
                  sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: "rgba(255,255,255,0.7)", border: `1px solid #7C3AED33`, fontFamily: monoFont, fontSize: "0.72rem", fontWeight: 600, color: "#7C3AED" }}
                >
                  {t.role}
                </Box>
              )}
            </Box>
            <TagList label="Audience" items={t.audience} accent="#7C3AED" />
            <TagList label="Topics Covered" items={t.topics} accent="#7C3AED" />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
