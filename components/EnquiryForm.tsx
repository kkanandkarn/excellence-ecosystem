"use client";

import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { forms, type Field, type FormType } from "@/lib/forms";
import { site } from "@/lib/site";

const noSubscribe = () => () => {};

type Values = Record<string, string | string[]>;

function check(field: Field, value: string | string[] | undefined) {
  const empty = !value || value.length === 0 || (typeof value === "string" && !value.trim());
  if (empty) return field.optional ? "" : field.type === "checks" ? "Choose at least one option." : field.type === "select" ? "Choose an option." : "Please fill in this field.";
  if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(value as string)) return "Enter a valid email, such as name@example.com.";
  if (field.type === "tel" && (value as string).replace(/\D/g, "").length < 8) return "Enter a phone number with at least 8 digits.";
  if (field.type === "number" && Number(value) < 1) return "Enter a number above zero.";
  return "";
}

/**
 * Validated enquiry form. There is no backend yet, so a valid form produces a
 * message the visitor sends through WhatsApp or email. To connect an API,
 * replace the `setMessage` call in `submit` with the request.
 */
export default function EnquiryForm({ type, initial = {} }: { type: FormType; initial?: Values }) {
  const config = forms[type];
  // Until JavaScript is ready, a submit would reload the page with personal details in the URL.
  const ready = useSyncExternalStore(noSubscribe, () => true, () => false);
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Values>(initial);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState<"" | "yes" | "no">("");

  useEffect(() => {
    if (message) doneRef.current?.focus();
  }, [message]);

  const set = (key: string, value: string | string[]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const f of config.fields) {
      const error = check(f, values[f.name]);
      if (error) next[f.name] = error;
    }
    if (!agreed) next.consent = "Please give your consent so we can reply.";
    setErrors(next);
    const first = [...config.fields.map((f) => f.name), "consent"].find((n) => next[n]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"] :is([role="combobox"], input, textarea)`)?.focus();
      return;
    }
    const lines = config.fields
      .filter((f) => values[f.name]?.length)
      .map((f) => `${f.label}: ${[values[f.name]].flat().join(", ")}`);
    setCopied("");
    setMessage([`${config.title} for ${site.name}`, "", ...lines].join("\n"));
  };

  if (message) {
    const connected = Boolean(site.whatsapp || site.email);
    return (
      <Paper variant="outlined" ref={doneRef} tabIndex={-1} sx={{ p: { xs: 2.5, md: 4 }, outline: "none" }}>
        <Alert severity={connected ? "info" : "warning"}>
          <AlertTitle>Your message is ready, but not sent yet</AlertTitle>
          {connected ? "Choose how you would like to send it." : "Online sending is not connected on this website yet. Copy your message to keep it."}
        </Alert>
        <Typography component="pre" variant="body2" sx={{ my: 3, whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontFamily: "inherit" }}>
          {message}
        </Typography>
        <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap" }}>
          {site.whatsapp && (
            <Button variant="contained" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener">Send on WhatsApp</Button>
          )}
          {site.email && (
            <Button variant={site.whatsapp ? "outlined" : "contained"} href={`mailto:${site.email}?subject=${encodeURIComponent(config.title)}&body=${encodeURIComponent(message)}`}>Send by email</Button>
          )}
          <Button variant="outlined" onClick={() => navigator.clipboard.writeText(message).then(() => setCopied("yes"), () => setCopied("no"))}>
            {copied === "yes" ? "Copied" : "Copy message"}
          </Button>
          <Button onClick={() => setMessage("")}>Edit details</Button>
        </Stack>
        <Typography role="status" variant="body2" sx={{ mt: 1.5 }}>
          {copied === "yes" && "Message copied."}
          {copied === "no" && "Copying was blocked by your browser. Select the text above instead."}
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper variant="outlined" component="form" noValidate ref={formRef} onSubmit={submit} aria-label={config.title} sx={{ p: { xs: 2.5, md: 4 } }}>
      {config.note && <Alert severity="info" sx={{ mb: 3 }}>{config.note}</Alert>}
      <Grid container spacing={2.5}>
        {config.fields.map((f) => {
          const id = `${uid}-${f.name}`;
          const label = f.optional ? `${f.label} (optional)` : f.label;
          const error = errors[f.name];
          return (
            <Grid key={f.name} data-field={f.name} size={{ xs: 12, sm: f.full ? 12 : 6 }}>
              {f.type === "checks" ? (
                <FormControl component="fieldset" error={!!error} aria-describedby={error ? `${id}-e` : undefined}>
                  <FormLabel component="legend">{label}</FormLabel>
                  <FormGroup sx={{ display: "grid", gridTemplateColumns: { sm: "1fr 1fr" }, columnGap: 3 }}>
                    {f.options!.map((o) => {
                      const list = (values[f.name] as string[]) ?? [];
                      return (
                        <FormControlLabel key={o} label={o} control={<Checkbox checked={list.includes(o)} onChange={(e) => set(f.name, e.target.checked ? [...list, o] : list.filter((x) => x !== o))} />} />
                      );
                    })}
                  </FormGroup>
                  {error && <FormHelperText id={`${id}-e`}>{error}</FormHelperText>}
                </FormControl>
              ) : (
                <TextField
                  id={id}
                  name={f.name}
                  label={label}
                  fullWidth
                  type={["select", "multiline", undefined].includes(f.type) ? undefined : f.type}
                  select={f.type === "select"}
                  multiline={f.type === "multiline"}
                  minRows={f.type === "multiline" ? 4 : undefined}
                  autoComplete={f.autoComplete}
                  value={values[f.name] ?? ""}
                  onChange={(e) => set(f.name, e.target.value)}
                  error={!!error}
                  helperText={error || f.help}
                  slotProps={f.type === "date" ? { inputLabel: { shrink: true } } : undefined}
                >
                  {f.type === "select" ? f.options!.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>) : null}
                </TextField>
              )}
            </Grid>
          );
        })}
        <Grid size={12} data-field="consent">
          <FormControl error={!!errors.consent}>
            <FormControlLabel
              sx={{ alignItems: "flex-start" }}
              control={<Checkbox checked={agreed} onChange={(e) => { setAgreed(e.target.checked); setErrors((x) => ({ ...x, consent: "" })); }} sx={{ mt: -0.75 }} />}
              label={<Typography variant="body2">{config.consent}</Typography>}
            />
            {errors.consent && <FormHelperText>{errors.consent}</FormHelperText>}
          </FormControl>
          <Box sx={{ mt: 1 }}>
            <Link href="/privacy" variant="body2">Read our privacy policy</Link>
          </Box>
        </Grid>
        <Grid size={12}>
          <Button type="submit" disabled={!ready} variant="contained" size="large">{config.submit}</Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
