"use client";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import { useId, useState } from "react";
import { pillars } from "@/lib/pillars";
import { CheckList } from "./ui";

const points = [
  { x: 130, y: 105 },
  { x: 350, y: 105 },
  { x: 350, y: 275 },
  { x: 130, y: 275 },
];

export default function MultiplierExplorer() {
  const id = useId();
  const [active, setActive] = useState(0);
  const p = pillars[active];
  const c = points[active];

  return (
    <Box>
      <Tabs value={active} onChange={(_, v) => setActive(v)} variant="scrollable" allowScrollButtonsMobile aria-label="Choose a dimension to work on" sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
        {pillars.map((x, i) => (
          <Tab key={x.key} label={x.name} id={`${id}-t${i}`} aria-controls={`${id}-panel`} />
        ))}
      </Tabs>
      <Grid container spacing={{ xs: 3, md: 6 }} sx={{ alignItems: "center" }} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-t${active}`}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box component="svg" viewBox="0 0 480 380" role="img" aria-label={`Ripples spreading from ${p.name} to the other three connected dimensions`} sx={{ width: "100%", display: "block", bgcolor: "primary.main", borderRadius: 1, color: "secondary.main" }}>
            {[80, 135, 190, 245, 300].map((r, i) => (
              <circle key={r} cx={c.x} cy={c.y} r={r} fill="none" stroke="currentColor" strokeWidth="1.5" opacity={0.6 - i * 0.11} />
            ))}
            {points.flatMap((a, i) => points.slice(i + 1).map((b) => (
              <line key={`${a.x}${a.y}${b.x}${b.y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fff" strokeWidth="1" opacity="0.3" />
            )))}
            {points.map((pt, i) => (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="54" fill={i === active ? "currentColor" : "#fff"} />
                <text x={pt.x} y={pt.y + 5} textAnchor="middle" fontSize="14.5" fontWeight="600" fill="#0d2242">{pillars[i].name}</text>
              </g>
            ))}
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h3" sx={{ mb: 1 }}>When you work on {p.name.toLowerCase()}</Typography>
          <CheckList items={p.spill} />
          <Typography variant="body2" sx={{ mt: 2, color: "text.secondary" }}>
            These are examples of possible positive spillover, not guaranteed outcomes.
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
}
