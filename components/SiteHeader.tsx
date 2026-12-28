"use client";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import Close from "@mui/icons-material/Close";
import ExpandMore from "@mui/icons-material/ExpandMore";
import MenuIcon from "@mui/icons-material/Menu";
import NextLink from "next/link";
import { useState } from "react";
import { navGroups } from "@/lib/nav";
import Logo from "./Logo";

export default function SiteHeader() {
  const [open, setOpen] = useState<{ label: string; anchor: HTMLElement } | null>(null);
  const [drawer, setDrawer] = useState(false);

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", color: "text.primary", borderBottom: 1, borderColor: "divider" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, justifyContent: "space-between" }}>
          <Logo />

          <Box component="nav" aria-label="Main" sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center" }}>
            {navGroups.map((g) => {
              const expanded = open?.label === g.label;
              const id = `menu-${g.label.toLowerCase().replace(/\s/g, "-")}`;
              return (
                <Box key={g.label}>
                  <Button
                    color="inherit"
                    size="small"
                    aria-haspopup="true"
                    aria-expanded={expanded}
                    aria-controls={expanded ? id : undefined}
                    onClick={(e) => setOpen({ label: g.label, anchor: e.currentTarget })}
                    endIcon={<ExpandMore />}
                    sx={{ fontWeight: 500, fontSize: "0.9063rem", px: 0.75, whiteSpace: "nowrap", "& .MuiButton-endIcon": { ml: 0.25 } }}
                  >
                    {g.label}
                  </Button>
                  <Menu id={id} anchorEl={expanded ? open.anchor : null} open={expanded} onClose={() => setOpen(null)}>
                    {g.links.map((l) => (
                      <MenuItem key={l.href} component={NextLink} href={l.href} onClick={() => setOpen(null)}>
                        {l.label}
                      </MenuItem>
                    ))}
                  </Menu>
                </Box>
              );
            })}
            <Button href="/contact" color="inherit" size="small" sx={{ fontWeight: 500, fontSize: "0.9063rem", px: 0.75 }}>
              Contact
            </Button>
          </Box>

          <Button href="/discover-your-priority" variant="contained" sx={{ display: { xs: "none", lg: "inline-flex" }, whiteSpace: "nowrap", flexShrink: 0 }}>
            Discover your priority
          </Button>
          <IconButton aria-label="Open menu" edge="end" color="inherit" onClick={() => setDrawer(true)} sx={{ display: { lg: "none" } }}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)} slotProps={{ paper: { sx: { width: "min(100%, 380px)" }, "aria-label": "Site menu" } }}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
          <IconButton aria-label="Close menu" onClick={() => setDrawer(false)}>
            <Close />
          </IconButton>
        </Box>
        <Box component="nav" aria-label="Mobile">
          {navGroups.map((g) => (
            <Accordion key={g.label} disableGutters elevation={0} square>
              <AccordionSummary expandIcon={<ExpandMore />} sx={{ fontWeight: 600 }}>
                {g.label}
              </AccordionSummary>
              <AccordionDetails sx={{ p: 0 }}>
                <List disablePadding>
                  {g.links.map((l) => (
                    <ListItem key={l.href} disablePadding>
                      <ListItemButton component={NextLink} href={l.href} onClick={() => setDrawer(false)} sx={{ pl: 4 }}>
                        <ListItemText primary={l.label} />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
        <Box sx={{ p: 2, display: "grid", gap: 1.5 }}>
          <Button href="/discover-your-priority" variant="contained" size="large" onClick={() => setDrawer(false)}>
            Discover your priority
          </Button>
          <Button href="/contact" variant="outlined" size="large" onClick={() => setDrawer(false)}>
            Contact us
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
