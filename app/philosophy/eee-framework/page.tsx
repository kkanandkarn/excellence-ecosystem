import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { CtaBand, FeatureGrid, Heading, PageHero, Section } from "@/components/ui";
import { pillars } from "@/lib/pillars";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("The E.E.E. Framework", "Environment, ecosystem and execution: the conditions that make positive habits easier to practise.", "/philosophy/eee-framework");

export default function Page() {
  return (
    <>
      <PageHero title="The E.E.E. Framework" intro="Environment, ecosystem and execution. Change is easier to practise when your surroundings, support and actions point the same way." crumbs={[{ label: "Our philosophy", href: "/philosophy" }]} />
      <Section>
        <Heading title="Three conditions for lasting practice" />
        <FeatureGrid items={[
          { title: "Environment", text: "Create surroundings that encourage positive behaviour." },
          { title: "Ecosystem", text: "Build supportive people, systems and resources." },
          { title: "Execution", text: "Convert knowledge and intentions into consistent action." },
        ]} />
      </Section>
      <Section tone="soft">
        <Heading title="Apply it to your Growth Pillar" intro="Examples of what each condition might look like. Use only the row that matches your current priority." />
        <TableContainer component={Paper} variant="outlined" tabIndex={0} role="region" aria-label="E.E.E. examples by dimension">
          <Table sx={{ minWidth: 760, "& td, & th": { verticalAlign: "top", fontSize: "0.9688rem" } }}>
            <TableHead>
              <TableRow>{["Dimension", "Environment", "Ecosystem", "Execution"].map((h) => <TableCell key={h} sx={{ fontWeight: 600 }}>{h}</TableCell>)}</TableRow>
            </TableHead>
            <TableBody>
              {pillars.map((p) => (
                <TableRow key={p.key}>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 600 }}>{p.name}</TableCell>
                  <TableCell>{p.eee.environment}</TableCell>
                  <TableCell>{p.eee.ecosystem}</TableCell>
                  <TableCell>{p.eee.execution}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Box sx={{ mt: 3 }}>Your environment can make positive habits easier to practise. It works best alongside a clear plan and support.</Box>
      </Section>
      <CtaBand title="Build the right conditions for one priority" primary={{ label: "Discover your priority", href: "/discover-your-priority" }} secondary={{ label: "The Practice Principle", href: "/philosophy/practice-principle" }} />
    </>
  );
}
