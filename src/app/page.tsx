import Box from "@mui/material/Box";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { portfolio } from "@/content/portfolio";

export default function Home() {
  return (
    <>
      <Nav data={portfolio} />
      <Box
        sx={{
          maxWidth: 1120,
          mx: "auto",
          px: { xs: 3, sm: 5, md: 8 },
          width: "100%",
        }}
      >
        <Hero data={portfolio} />
      </Box>
    </>
  );
}
