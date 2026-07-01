"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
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
  const [open, setOpen] = useState(false);

  const initials = data.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  const contactHref = data.links.email ? `mailto:${data.links.email}` : data.links.linkedin;

  const items = [
    { label: "CV", href: "/cv", external: false },
    { label: "Projects", href: "/projects", external: false },
    { label: "Certificates", href: "/certificates", external: false },
    { label: "Contact", href: contactHref, external: true },
  ];

  return (
    <Box
      component="nav"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 20,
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

        {/* Desktop links */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 4 }}>
          {items.map((item) =>
            item.external ? (
              <Box key={item.label} component="a" href={item.href} target={data.links.email ? undefined : "_blank"} rel="noopener noreferrer" sx={linkSx}>
                {item.label}
              </Box>
            ) : (
              <Box key={item.label} component={Link} href={item.href} sx={linkSx}>
                {item.label}
              </Box>
            )
          )}
        </Box>

        {/* Mobile hamburger */}
        <IconButton
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          sx={{ display: { xs: "inline-flex", md: "none" }, color: colors.inkPrimary }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      {/* Mobile drawer — slides from the right */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: { xs: "76vw", sm: 320 }, bgcolor: colors.pageBg } } }}
      >
        <Box sx={{ p: 3, display: "flex", flexDirection: "column", height: "100%" }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
            <Box component="span" sx={{ fontFamily: monoFont, fontWeight: 700, fontSize: "1rem", color: colors.inkPrimary }}>
              <Box component="span" sx={{ color: colors.orchidAccent }}>
                {initials}
              </Box>
              .portfolio
            </Box>
            <IconButton onClick={() => setOpen(false)} aria-label="Close menu" size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column" }}>
            {items.map((item) => {
              const drawerLinkSx = {
                py: 2,
                fontFamily: monoFont,
                fontSize: "1.1rem",
                fontWeight: 500,
                color: colors.inkPrimary,
                textDecoration: "none",
                borderBottom: `1px solid ${colors.borderLine}`,
                transition: "color 0.15s ease",
                "&:hover": { color: colors.orchidAccent },
              } as const;

              return item.external ? (
                <Box
                  key={item.label}
                  component="a"
                  href={item.href}
                  target={data.links.email ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  sx={drawerLinkSx}
                >
                  {item.label}
                </Box>
              ) : (
                <Box key={item.label} component={Link} href={item.href} onClick={() => setOpen(false)} sx={drawerLinkSx}>
                  {item.label}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}
