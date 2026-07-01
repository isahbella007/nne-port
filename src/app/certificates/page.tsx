import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Nav from "@/components/Nav";
import Certificates from "@/components/Certificates";
import Training from "@/components/Training";
import { portfolio } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Certifications & Training",
};

export default function CertificatesPage() {
  return (
    <>
      <Nav data={portfolio} />
      <Box sx={{ maxWidth: 1120, mx: "auto", px: { xs: 3, sm: 5, md: 8 }, width: "100%" }}>
        <Certificates data={portfolio} />
        <Training data={portfolio} />
      </Box>
    </>
  );
}
