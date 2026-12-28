"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useEffect, useRef, useState } from "react";
import { getPillar, pillars, type PillarKey } from "@/lib/pillars";
import EnquiryForm from "./EnquiryForm";
import { HourPlan } from "./HourOfPower";
import { CheckList } from "./ui";

const steps = ["Your life today", "Your strength", "Your next priority", "Your reason"];
const feelings = ["Needs attention", "Getting by", "Steady", "Strong"];
const reasons = [
  "A problem I want to improve",
  "An immediate priority I cannot ignore",
  "A need that is not being met",
  "A personal desire",
  "An aspiration or life goal",
  "I want more satisfaction here",
];

function PillarChoice({ label, value, onChange, exclude, detail }: { label: string; value: PillarKey | ""; onChange: (k: PillarKey) => void; exclude?: PillarKey | ""; detail: (k: PillarKey) => string }) {
  return (
    <RadioGroup aria-label={label} value={value} onChange={(e) => onChange(e.target.value as PillarKey)} sx={{ display: "grid", gap: 1.5, gridTemplateColumns: { sm: "1fr 1fr" } }}>
      {pillars.filter((p) => p.key !== exclude).map((p) => (
        <Paper key={p.key} variant="outlined" sx={{ borderColor: value === p.key ? "primary.main" : "divider", bgcolor: value === p.key ? "grey.100" : undefined }}>
          <FormControlLabel
            value={p.key}
            control={<Radio />}
            sx={{ m: 0, p: 1.5, width: "100%", alignItems: "flex-start" }}
            label={<Box sx={{ pt: 1 }}><Typography sx={{ fontWeight: 600 }}>{p.name}</Typography><Typography variant="body2" sx={{ color: "text.secondary" }}>{detail(p.key)}</Typography></Box>}
          />
        </Paper>
      ))}
    </RadioGroup>
  );
}

export default function Assessment() {
  const [step, setStep] = useState(0);
  const [today, setToday] = useState<Partial<Record<PillarKey, string>>>({});
  const [strength, setStrength] = useState<PillarKey | "">("");
  const [growth, setGrowth] = useState<PillarKey | "">("");
  const [reason, setReason] = useState("");
  const [goal, setGoal] = useState("");
  const [enquire, setEnquire] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) {
      titleRef.current?.focus({ preventScroll: true });
      titleRef.current?.scrollIntoView({ block: "center" });
    }
  }, [step]);

  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };

  const ready = [pillars.every((p) => today[p.key]), !!strength, !!growth, !!reason][step];
  const heading = { ref: titleRef, tabIndex: -1, sx: { outline: "none", mb: 1 } } as const;

  if (step === 4) {
    const s = getPillar(strength)!;
    const g = getPillar(growth)!;
    const others = pillars.filter((p) => p !== s && p !== g).map((p) => p.name.toLowerCase());
    const goalText = goal.trim();
    return (
      <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 5 } }}>
        <Typography variant="h2" {...heading}>Your next priority: {g.name}</Typography>
        <Typography sx={{ color: "text.secondary", mb: 4 }}>
          Based on your own choices, start with {g.name.toLowerCase()} and let your strength in {s.name.toLowerCase()} support you.
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Card sx={{ height: "100%", bgcolor: "primary.main", color: "common.white" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h3" component="p">Strength Pillar: {s.name}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>You feel this is already working. Keep the habits that sustain it.</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Card sx={{ height: "100%", bgcolor: "secondary.main", color: "primary.main" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h3" component="p">Growth Pillar: {g.name}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>{reason}.{goalText && ` Your goal: ${goalText}`}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Typography variant="h3" sx={{ mt: 5, mb: 1 }}>Suggested first action</Typography>
        <Typography>{g.firstAction}</Typography>

        <Typography variant="h3" sx={{ mt: 5, mb: 2 }}>Your Hour of Power</Typography>
        <HourPlan pillar={g} />

        <Typography variant="h3" sx={{ mt: 5, mb: 1 }}>Make it easier to practise</Typography>
        <CheckList items={[g.eee.environment, g.eee.ecosystem, g.eee.execution]} />

        <Typography sx={{ mt: 4 }}>
          Keep {others.join(" and ")} in view, and review all four dimensions once this priority has progressed.
        </Typography>
        <Alert severity="info" sx={{ my: 4 }}>
          This is a self-reflection tool based on your own answers. It is not a scientific diagnosis or a validated psychological test.
        </Alert>
        {enquire ? (
          <EnquiryForm
            type="consultation"
            initial={{ requirements: `Strength Pillar: ${s.name}\nGrowth Pillar: ${g.name}\nReason: ${reason}${goalText ? `\nGoal: ${goalText}` : ""}` }}
          />
        ) : (
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button variant="contained" size="large" onClick={() => setEnquire(true)}>Discuss this in a consultation</Button>
            <Button variant="outlined" size="large" onClick={() => go(0)}>Change my answers</Button>
          </Stack>
        )}
      </Paper>
    );
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 5 } }}>
      <Stepper activeStep={step} alternativeLabel sx={{ mb: 5, "& .MuiStepLabel-label": { display: { xs: "none", sm: "block" } } }}>
        {steps.map((s) => <Step key={s}><StepLabel>{s}</StepLabel></Step>)}
      </Stepper>

      {step === 0 && (
        <>
          <Typography variant="h2" {...heading}>How does each area feel today?</Typography>
          <Typography sx={{ color: "text.secondary", mb: 3 }}>There are no right answers. This only helps you reflect; it will not choose for you.</Typography>
          <Grid container spacing={2.5}>
            {pillars.map((p) => (
              <Grid key={p.key} size={{ xs: 12, sm: 6 }}>
                <TextField id={`today-${p.key}`} select fullWidth label={p.name} value={today[p.key] ?? ""} onChange={(e) => setToday({ ...today, [p.key]: e.target.value })}>
                  {feelings.map((f) => <MenuItem key={f} value={f}>{f}</MenuItem>)}
                </TextField>
              </Grid>
            ))}
          </Grid>
        </>
      )}
      {step === 1 && (
        <>
          <Typography variant="h2" {...heading}>Which pillar is already strong?</Typography>
          <Typography sx={{ color: "text.secondary", mb: 3 }}>Choose the area where you feel most satisfied or stable.</Typography>
          <PillarChoice label="Strength Pillar" value={strength} onChange={(k) => { setStrength(k); if (k === growth) setGrowth(""); }} detail={(k) => `${getPillar(k)!.strengthSign} You said: ${today[k]?.toLowerCase()}.`} />
        </>
      )}
      {step === 2 && (
        <>
          <Typography variant="h2" {...heading}>Which one pillar do you want next?</Typography>
          <Typography sx={{ color: "text.secondary", mb: 3 }}>It does not have to be your weakest area. Choose what matters most to you now.</Typography>
          <PillarChoice label="Growth Pillar" value={growth} exclude={strength} onChange={setGrowth} detail={(k) => `${getPillar(k)!.summary} You said: ${today[k]?.toLowerCase()}.`} />
        </>
      )}
      {step === 3 && (
        <>
          <Typography variant="h2" {...heading}>Why {growth && getPillar(growth)!.name.toLowerCase()}, and why now?</Typography>
          <RadioGroup aria-label="Reason for this priority" value={reason} onChange={(e) => setReason(e.target.value)} sx={{ my: 2, display: "grid", gridTemplateColumns: { sm: "1fr 1fr" } }}>
            {reasons.map((r) => <FormControlLabel key={r} value={r} control={<Radio />} label={r} />)}
          </RadioGroup>
          <TextField id="goal" label="Your immediate goal or aspiration (optional)" fullWidth multiline minRows={2} value={goal} onChange={(e) => setGoal(e.target.value)} slotProps={{ htmlInput: { maxLength: 300 } }} />
        </>
      )}

      <Stack direction="row" spacing={2} sx={{ mt: 5, justifyContent: "space-between" }}>
        <Button onClick={() => go(step - 1)} disabled={step === 0}>Back</Button>
        <Button variant="contained" size="large" disabled={!ready} onClick={() => go(step + 1)}>{step === 3 ? "See my priority" : "Continue"}</Button>
      </Stack>
    </Paper>
  );
}
