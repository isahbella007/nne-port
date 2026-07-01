"use client";

import Box from "@mui/material/Box";
import Link from "next/link";
import { colors, monoFont } from "@/theme/theme";
import type { Portfolio } from "@/content/portfolio";

const linkSx = {
  fontFamily: monoFont,
  fontSize: "0.9rem",
  fontWeight: 500,
  color: colors.inkBody,
  textDecoration: "none",
  transition: "color 0.15s ease",
  "&:hover": { color: colors.orchidAccent },
} as const;

export default function Nav({ data }: { data: Portfolio }) {
  const initials = data.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  const contactHref = data.links.email ? `mailto:${data.links.email}` : data.links.linkedin;

  return (
    <Box
      component="nav"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        backdropFilter: "blur(10px)",
        bgcolor: "rgba(244,241,254,0.72)",
        borderBottom: `1px solid ${colors.borderLine}`,
      }}
    >
      <Box
        sx={{
          maxWidth: 1120,
          mx: "auto",
          px: { xs: 3, sm: 5, md: 8 },
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo → home */}
        <Box
          component={Link}
          href="/"
          sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "1rem", color: colors.inkPrimary, textDecoration: "none" }}
        >
          <Box component="span" sx={{ color: colors.orchidAccent }}>
            {initials}
          </Box>
          .portfolio
        </Box>

        {/* Links */}
        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 2.5, md: 4 } }}>
          <Box component={Link} href="/cv" sx={linkSx}>
            CV
          </Box>
          <Box component={Link} href="/projects" sx={linkSx}>
            Projects
          </Box>
          <Box component={Link} href="/certificates" sx={{ ...linkSx, display: { xs: "none", sm: "inline" } }}>
            Certificates
          </Box>
          <Box
            component="a"
            href={contactHref}
            target={data.links.email ? undefined : "_blank"}
            rel="noopener noreferrer"
            sx={linkSx}
          >
            Contact
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
