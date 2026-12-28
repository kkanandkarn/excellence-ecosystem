import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Savings from "@mui/icons-material/SavingsOutlined";
import Diversity3 from "@mui/icons-material/Diversity3Outlined";
import VolunteerActivism from "@mui/icons-material/VolunteerActivismOutlined";
import type { PillarKey } from "@/lib/pillars";

export const pillarIcons: Record<PillarKey, typeof FavoriteBorder> = {
  health: FavoriteBorder,
  wealth: Savings,
  relationships: Diversity3,
  gratitude: VolunteerActivism,
};
