import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { colors, monoFont, accentGradient } from "@/theme/theme";
import ProjectsSection from "@/components/ProjectsSection";
import type { Portfolio } from "@/content/portfolio";

const gradientText = {
  background: accentGradient,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
} as const;

export default function Projects({ data }: { data: Portfolio }) {
  return (
    <Box component="section" id="projects" sx={{ pt: { xs: 3, md: 4 }, pb: { xs: 8, md: 11 }, scrollMarginTop: "80px" }}>
      <Box component="span" sx={{ fontFamily: monoFont, fontWeight: 600, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", ...gradientText }}>
        Portfolio
      </Box>
      <Typography variant="h2" component="h2" sx={{ mt: 1, mb: { xs: 3, md: 4 } }}>
        Selected Work
      </Typography>
      <ProjectsSection projects={data.projects} />
    </Box>
  );
}
