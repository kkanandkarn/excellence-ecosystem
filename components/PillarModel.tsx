"use client";

import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useId, useState } from "react";
import { pillars, type PillarKey } from "@/lib/pillars";
import { pillarIcons } from "./pillarIcons";

/** Four equal pillars: one strength, one growth focus, two kept in view. */
export default function PillarModel() {
  const id = useId();
  const [strength, setStrength] = useState<PillarKey>("relationships");
  const [growth, setGrowth] = useState<PillarKey>("health");

  // Picking the pillar already used by the other role swaps the two.
  const pickStrength = (k: PillarKey) => {
    if (k === growth) setGrowth(strength);
    setStrength(k);
  };
  const pickGrowth = (k: PillarKey) => {
    if (k === strength) setStrength(growth);
    setGrowth(k);
  };

  const select = (label: string, value: PillarKey, pick: (k: PillarKey) => void) => (
    <FormControl fullWidth size="small">
      <InputLabel id={`${id}-${label}`}>{label}</InputLabel>
      <Select labelId={`${id}-${label}`} label={label} value={value} onChange={(e) => pick(e.target.value as PillarKey)}>
        {pillars.map((p) => (
          <MenuItem key={p.key} value={p.key}>{p.name}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  return (
    <Paper elevation={0} sx={{ p: { xs: 2, sm: 3 }, color: "text.primary", border: 1, borderColor: "divider" }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        {select("Already strong", strength, pickStrength)}
        {select("Strengthen next", growth, pickGrowth)}
      </Stack>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: { xs: 0.75, sm: 1.5 }, mt: 3 }} aria-live="polite">
        {pillars.map((p) => {
          const Icon = pillarIcons[p.key];
          const role = p.key === strength ? "Strength" : p.key === growth ? "Growth" : "In view";
          return (
            <Box
              key={p.key}
              sx={{
                height: { xs: 210, sm: 250 }, borderRadius: 1, border: 1, py: 2, px: 0.5,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", textAlign: "center",
                transition: "background-color .3s, color .3s",
                ...(role === "Strength" && { bgcolor: "primary.main", color: "common.white", borderColor: "primary.main" }),
                ...(role === "Growth" && { bgcolor: "secondary.main", color: "primary.main", borderColor: "secondary.main" }),
                ...(role === "In view" && { bgcolor: "grey.100", borderColor: "divider" }),
              }}
            >
              <Icon aria-hidden sx={{ fontSize: 30 }} />
              <Typography sx={{ fontWeight: 600, fontSize: { xs: "0.75rem", sm: "0.9375rem" } }}>{p.name}</Typography>
              <Typography sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>{role}</Typography>
            </Box>
          );
        })}
      </Box>
      <Typography variant="body2" sx={{ mt: 2, color: "text.secondary" }}>
        All four pillars matter equally. One gets your active focus; the others stay in view and are reviewed.
      </Typography>
    </Paper>
  );
}
