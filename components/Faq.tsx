"use client";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMore from "@mui/icons-material/ExpandMore";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((f) => (
        <Accordion key={f.q} disableGutters elevation={0} square sx={{ bgcolor: "transparent", borderBottom: 1, borderColor: "divider", "&::before": { display: "none" } }}>
          <AccordionSummary expandIcon={<ExpandMore />} sx={{ px: 0, py: 1, fontWeight: 600 }}>
            {f.q}
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0, pb: 3 }}>
            <Typography sx={{ color: "text.secondary", maxWidth: 680 }}>{f.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
