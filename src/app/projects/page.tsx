import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import { portfolio } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Selected Work",
};

export default function ProjectsPage() {
  return (
    <>
      <Nav data={portfolio} />
      <Box sx={{ maxWidth: 1120, mx: "auto", px: { xs: 3, sm: 5, md: 8 }, width: "100%" }}>
        <Projects data={portfolio} />
      </Box>
    </>
  );
}
