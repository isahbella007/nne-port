import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { colors, monoFont, accentGradient } from "@/theme/theme";
import type { Portfolio } from "@/content/portfolio";

type CertGroup = Portfolio["certifications"][number];
type CertItem = CertGroup["items"][number];

const gradientText = {
  background: accentGradient,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
} as const;

/** Accent colour per category, cycling the purple family. */
const accents = ["#7C3AED", "#A855F7", "#9333EA", "#6D28D9"];

/** Parse a 4-digit year for sorting; non-numeric (e.g. "Ongoing") sorts to the top. */
function yearValue(year: string) {
  const match = year.match(/\d{4}/);
  return match ? Number(match[0]) : Number.POSITIVE_INFINITY;
}

function TimelineItem({ item, accent, isLast }: { item: CertItem; accent: string; isLast: boolean }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "52px 1fr", md: "68px 1fr" }, columnGap: { xs: 2, md: 3 } }}>
      {/* Year */}
      <Box sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "0.82rem", color: accent, textAlign: "right", pt: "1px" }}>
        {item.year}
      </Box>

      {/* Rail + content */}
      <Box sx={{ position: "relative", borderLeft: `2px solid ${accent}33`, pl: { xs: 2.5, md: 3 }, pb: isLast ? 0 : 4 }}>
        {/* Node on the rail */}
        <Box
          sx={{
            position: "absolute",
            left: "-6px",
            top: "4px",
            width: 11,
            height: 11,
            borderRadius: "50%",
            background: accentGradient,
            border: `2px solid ${colors.pageBg}`,
          }}
        />
        <Typography sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "0.98rem", color: colors.inkPrimary, lineHeight: 1.3 }}>
          {item.name}
        </Typography>
        {item.issuer && (
          <Typography variant="body2" sx={{ mt: 0.25, color: colors.inkBody }}>
            {item.issuer}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

function CategorySection({ group, accent }: { group: CertGroup; accent: string }) {
  const sorted = [...group.items].sort((a, b) => yearValue(b.year) - yearValue(a.year));

  return (
    <Box component="section" sx={{ mt: { xs: 5, md: 6 } }}>
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5, mb: 3 }}>
        <Typography component="h3" sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "1.15rem", color: accent }}>
          {group.category}
        </Typography>
        <Box component="span" sx={{ fontFamily: monoFont, fontSize: "0.78rem", color: colors.inkBody }}>
          {group.items.length} {group.items.length === 1 ? "credential" : "credentials"}
        </Box>
      </Box>

      <Box>
        {sorted.map((item, i) => (
          <TimelineItem key={item.name} item={item} accent={accent} isLast={i === sorted.length - 1} />
        ))}
      </Box>
    </Box>
  );
}

export default function Certificates({ data }: { data: Portfolio }) {
  return (
    <Box component="section" id="certificates" sx={{ pt: { xs: 3, md: 4 }, pb: { xs: 4, md: 6 } }}>
      {/* <Box component="span" sx={{ fontFamily: monoFont, fontWeight: 600, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", ...gradientText }}>
        Credentials
      </Box> */}
      <Typography variant="h2" component="h2" sx={{ mt: 1 }}>
        Certifications
      </Typography>

      {data.certifications.map((group, i) => (
        <CategorySection key={group.category} group={group} accent={accents[i % accents.length]} />
      ))}
    </Box>
  );
}
