"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { colors, monoFont, accentGradient } from "@/theme/theme";
import type { Project } from "@/content/portfolio";

const gradientText = {
  background: accentGradient,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
} as const;

/** Single quadrant-style colour used across all project cards. */
const CARD = { bg: "#F1ECFD", accent: "#7C3AED" };

function Chip({ children, accent }: { children: React.ReactNode; accent: string }) {
  return (
    <Box
      component="span"
      sx={{
        fontFamily: monoFont,
        fontSize: "0.72rem",
        fontWeight: 500,
        color: accent,
        bgcolor: "rgba(255,255,255,0.65)",
        border: `1px solid ${accent}22`,
        px: 1.1,
        py: 0.35,
        borderRadius: "8px",
      }}
    >
      {children}
    </Box>
  );
}

function ProjectCard({ project, accent, bg, onOpen }: { project: Project; accent: string; bg: string; onOpen: () => void }) {
  return (
    <Box
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: bg,
        borderRadius: "16px",
        p: { xs: 3, md: 3.25 },
        cursor: "pointer",
        outline: "none",
        transition: "transform 0.18s ease, box-shadow 0.18s ease",
        "&:focus-visible": { boxShadow: `0 0 0 2px ${accent}` },
        "@media (hover: hover)": {
          "&:hover": { transform: "translateY(-4px)", boxShadow: `0 18px 40px -20px ${accent}` },
        },
      }}
    >
      {/* Icon + status */}
      <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 2 }}>
        <Box
          sx={{
            width: 46,
            height: 46,
            borderRadius: "12px",
            bgcolor: "rgba(255,255,255,0.75)",
            border: `1px solid ${accent}22`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
          }}
        >
          {project.icon}
        </Box>
        {project.status && (
          <Box
            component="span"
            sx={{ fontFamily: monoFont, fontSize: "0.68rem", fontWeight: 600, color: accent, bgcolor: "rgba(255,255,255,0.7)", px: 1, py: 0.4, borderRadius: 999 }}
          >
            {project.status}
          </Box>
        )}
      </Box>

      {/* Title */}
      <Typography
        component="h3"
        sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.3, color: colors.inkPrimary }}
      >
        {project.title}
      </Typography>

      {/* Description — clamped */}
      <Typography
        variant="body2"
        sx={{ mt: 1.25, color: colors.inkBody, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}
      >
        {project.description}
      </Typography>

      {/* Stack chips */}
      <Box sx={{ mt: "auto", pt: 2.5, display: "flex", flexWrap: "wrap", gap: 0.75, alignItems: "center" }}>
        {project.stack.slice(0, 3).map((tech) => (
          <Chip key={tech} accent={accent}>
            {tech}
          </Chip>
        ))}
        {project.stack.length > 3 && (
          <Box component="span" sx={{ fontFamily: monoFont, fontSize: "0.72rem", color: colors.inkBody }}>
            +{project.stack.length - 3}
          </Box>
        )}
      </Box>

      {/* View details */}
      <Box
        component="span"
        sx={{ mt: 2, fontFamily: monoFont, fontWeight: 700, fontSize: "0.82rem", color: accent }}
      >
        View Details →
      </Box>
    </Box>
  );
}

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            accent={CARD.accent}
            bg={CARD.bg}
            onOpen={() => setActive(project)}
          />
        ))}
      </Box>

      {/* ── Detail drawer ──────────────────────────────────────── */}
      <Drawer
        anchor="right"
        open={Boolean(active)}
        onClose={() => setActive(null)}
        slotProps={{ paper: { sx: { width: { xs: "100vw", sm: 480 }, bgcolor: colors.cardBg } } }}
      >
        {active && (
          <Box sx={{ p: { xs: 3, sm: 5 }, display: "flex", flexDirection: "column", gap: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Box component="span" sx={{ fontSize: "1.75rem" }}>
                {active.icon}
              </Box>
              <IconButton onClick={() => setActive(null)} aria-label="Close" size="small">
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>

            {active.status && (
              <Box component="span" sx={{ fontFamily: monoFont, fontSize: "0.72rem", fontWeight: 600, ...gradientText, alignSelf: "flex-start" }}>
                ● {active.status}
              </Box>
            )}

            <Typography component="h2" sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "1.35rem", color: colors.inkPrimary, lineHeight: 1.3 }}>
              {active.title}
            </Typography>

            <Typography variant="body1" sx={{ mt: 1 }}>
              {active.description}
            </Typography>

            {active.highlights && active.highlights.length > 0 && (
              <Box component="ul" sx={{ mt: 1, pl: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 1.25 }}>
                {active.highlights.map((point) => (
                  <Box component="li" key={point} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                    <Box component="span" sx={{ color: colors.orchidAccent, fontWeight: 700, lineHeight: 1.6 }}>
                      →
                    </Box>
                    <Typography variant="body2">{point}</Typography>
                  </Box>
                ))}
              </Box>
            )}

            <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
              {active.stack.map((tech) => (
                <Chip key={tech} accent={colors.orchidAccent}>
                  {tech}
                </Chip>
              ))}
            </Box>
          </Box>
        )}
      </Drawer>
    </>
  );
}
