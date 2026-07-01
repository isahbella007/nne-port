import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { colors, monoFont, accentGradient } from "@/theme/theme";
import type { Portfolio } from "@/content/portfolio";

type Role = Portfolio["cv"]["experience"][number];

const ACCENT = "#7C3AED";

const gradientText = {
  background: accentGradient,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
} as const;

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <Box component="span" sx={{ fontFamily: monoFont, fontWeight: 600, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", ...gradientText }}>
      {children}
    </Box>
  );
}

function Bullets({ points }: { points: string[] }) {
  return (
    <Box component="ul" sx={{ mt: 1, pl: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 0.75 }}>
      {points.map((point) => (
        <Box component="li" key={point} sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
          <Box component="span" sx={{ color: ACCENT, fontWeight: 700, lineHeight: 1.6, flexShrink: 0 }}>
            ▹
          </Box>
          <Typography variant="body2" sx={{ color: colors.inkBody }}>
            {point}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

function ExperienceEntry({ role, isLast }: { role: Role; isLast: boolean }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "170px 1fr" }, columnGap: { md: 3 } }}>
      {/* Dates — left column on desktop */}
      <Box sx={{ display: { xs: "none", md: "block" }, textAlign: "right", pt: "3px", fontFamily: monoFont, fontWeight: 700, fontSize: "0.8rem", color: ACCENT }}>
        {role.dates}
      </Box>

      {/* Rail + content */}
      <Box sx={{ position: "relative", borderLeft: `2px solid ${ACCENT}33`, pl: { xs: 2.5, md: 4 }, pb: isLast ? 0 : { xs: 4, md: 5 } }}>
        <Box sx={{ position: "absolute", left: "-6px", top: "4px", width: 11, height: 11, borderRadius: "50%", background: accentGradient, border: `2px solid ${colors.pageBg}` }} />

        {/* Dates — inline on mobile */}
        <Box sx={{ display: { xs: "block", md: "none" }, mb: 0.5, fontFamily: monoFont, fontWeight: 700, fontSize: "0.78rem", color: ACCENT }}>
          {role.dates}
        </Box>

        <Typography component="h3" sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: { xs: "1.02rem", md: "1.1rem" }, color: colors.inkPrimary, lineHeight: 1.35 }}>
          {role.title}
        </Typography>
        <Typography variant="body2" sx={{ mt: 0.5, color: colors.inkBody }}>
          {role.org} · {role.location}
        </Typography>

        {role.groups.map((group, gi) => (
          <Box key={group.title ?? gi} sx={{ mt: 2.5 }}>
            {group.title && (
              <Box component="span" sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "0.82rem", color: ACCENT, letterSpacing: "0.02em" }}>
                {group.title}
              </Box>
            )}
            <Bullets points={group.points} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function Cv({ data }: { data: Portfolio }) {
  const { coreSkills, experience } = data.cv;

  const [first, ...rest] = data.name.split(" ");
  const contactLinkSx = {
    display: "inline-flex",
    alignItems: "center",
    gap: 0.75,
    fontFamily: monoFont,
    fontSize: "0.85rem",
    fontWeight: 500,
    color: colors.inkBody,
    textDecoration: "none",
    transition: "color 0.15s ease",
    "&:hover": { color: ACCENT },
  } as const;

  return (
    <Box sx={{ pt: { xs: 4, md: 6 }, pb: { xs: 8, md: 12 } }}>
      {/* ── CV header: name, contact, download ─────────────────── */}
      <Box component="header" sx={{ pb: { xs: 4, md: 5 }, mb: { xs: 5, md: 6 }, borderBottom: `1px solid ${colors.borderLine}` }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Typography variant="h1" component="h1" sx={{ fontSize: { xs: "2.4rem", md: "3.25rem" } }}>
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
            <Box component="p" sx={{ mt: 1.5, fontFamily: monoFont, fontWeight: 500, fontSize: { xs: "0.95rem", md: "1.05rem" }, letterSpacing: "0.04em", color: colors.inkBody }}>
              {data.role}
            </Box>
          </Box>

          <Button
            component="a"
            href={data.links.cv}
            download
            variant="contained"
            disableElevation
            sx={{ background: accentGradient, color: "#FFFFFF", px: 3, py: 1.25, borderRadius: 999, fontSize: "0.9rem", boxShadow: "0 12px 28px -10px rgba(124,58,237,0.6)", "&:hover": { filter: "brightness(1.07)" } }}
          >
            ↓ Download PDF
          </Button>
        </Box>

        {/* Contact row */}
        <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: { xs: 2, md: 3.5 } }}>
          {data.links.phone && (
            <Box component="a" href={`tel:${data.links.phone}`} sx={contactLinkSx}>
              ✆ {data.links.phone}
            </Box>
          )}
          {data.links.email && (
            <Box component="a" href={`mailto:${data.links.email}`} sx={contactLinkSx}>
              ✉ {data.links.email}
            </Box>
          )}
          <Box component="a" href={data.links.linkedin} target="_blank" rel="noopener noreferrer" sx={contactLinkSx}>
            in · LinkedIn
          </Box>
        </Box>
      </Box>

      {/* ── Core Skills ────────────────────────────────────────── */}
      <Box component="section">
        <Kicker>Core Skills</Kicker>
        <Typography variant="h2" component="h2" sx={{ mt: 1, mb: { xs: 3, md: 4 } }}>
          Core Skills
        </Typography>

        <Box>
          {coreSkills.map((skill, i) => (
            <Box
              key={skill.label}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "200px 1fr" },
                columnGap: { md: 3 },
                gap: { xs: 0.5, md: 0 },
                py: { xs: 2, md: 2.5 },
                borderTop: i === 0 ? "none" : `1px solid ${colors.borderLine}`,
              }}
            >
              <Box component="span" sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "0.9rem", color: ACCENT }}>
                {skill.label}
              </Box>
              <Typography variant="body2" sx={{ color: colors.inkBody }}>
                {skill.skills}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ── Professional Experience ────────────────────────────── */}
      <Box component="section" sx={{ mt: { xs: 7, md: 10 } }}>
        <Kicker>Career</Kicker>
        <Typography variant="h2" component="h2" sx={{ mt: 1, mb: { xs: 4, md: 5 } }}>
          Professional Experience
        </Typography>

        <Box>
          {experience.map((role, i) => (
            <ExperienceEntry key={role.title} role={role} isLast={i === experience.length - 1} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
