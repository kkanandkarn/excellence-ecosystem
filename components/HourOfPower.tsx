"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { pillars, type Pillar, type PillarKey } from "@/lib/pillars";

export function HourPlan({ pillar }: { pillar: Pillar }) {
  return (
    <Grid container spacing={2}>
      {([
        ["Learn", pillar.hour.learn],
        ["Visualise", pillar.hour.visualise],
        ["Activity", pillar.hour.activity],
      ] as const).map(([title, text]) => (
        <Grid key={title} size={{ xs: 12, sm: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 3 }}>
              <Typography sx={{ color: "secondary.dark", fontWeight: 600 }}>20 minutes</Typography>
              <Typography variant="h3" component="h4" sx={{ my: 1 }}>{title}</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>{text}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default function HourOfPower() {
  const [key, setKey] = useState<PillarKey>("health");
  const pillar = pillars.find((p) => p.key === key)!;
  return (
    <Box>
      <ToggleButtonGroup exclusive value={key} onChange={(_, v) => v && setKey(v)} aria-label="Dimension for this hour" color="primary" sx={{ mb: 3, flexWrap: "wrap", bgcolor: "background.paper" }}>
        {pillars.map((p) => (
          <ToggleButton key={p.key} value={p.key} sx={{ textTransform: "none", px: { xs: 1.25, sm: 2.5 }, fontSize: { xs: "0.875rem", sm: "1rem" } }}>{p.name}</ToggleButton>
        ))}
      </ToggleButtonGroup>
      <Box aria-live="polite">
        <HourPlan pillar={pillar} />
      </Box>
    </Box>
  );
}
