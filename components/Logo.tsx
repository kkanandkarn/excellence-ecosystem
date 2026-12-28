import Box from "@mui/material/Box";
import Link from "@mui/material/Link";

/** Text wordmark with a four-pillar mark. Replace with the approved logo when available. */
export default function Logo() {
  return (
    <Link href="/" color="inherit" underline="none" sx={{ display: "inline-flex", alignItems: "center", gap: 1.25, fontWeight: 600, fontSize: "1.125rem", letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>
      <Box component="svg" viewBox="0 0 28 24" aria-hidden sx={{ width: 28, height: 24, color: "secondary.main" }}>
        {[0, 8, 16, 24].map((x) => (
          <rect key={x} x={x} y="0" width="4" height="24" rx="1" fill="currentColor" />
        ))}
      </Box>
      Excellence Ecosystem
    </Link>
  );
}
