import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Nav from "@/components/Nav";
import Cv from "@/components/Cv";
import { portfolio } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Nnenna Kalu Alie",
};

export default function CvPage() {
  return (
    <>
      <Nav data={portfolio} />
      <Box sx={{ maxWidth: 1120, mx: "auto", px: { xs: 3, sm: 5, md: 8 }, width: "100%" }}>
        <Cv data={portfolio} />
      </Box>
    </>
  );
}
